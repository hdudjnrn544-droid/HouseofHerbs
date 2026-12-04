import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import express from "express";
import { rateLimit } from "express-rate-limit";

const scrypt = promisify(scryptCallback);
const PASSWORD_KEY_LENGTH = 64;
const PASSWORD_SALT_BYTES = 16;
const PASSWORD_SCRYPT_OPTIONS = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const SESSION_COOKIE = "houseofherbs_session";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;
const DUMMY_SALT = "house-of-herbs-authentication";
const DUMMY_HASH = Buffer.alloc(PASSWORD_KEY_LENGTH);

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

async function derivePassword(password, salt) {
  return scrypt(password, salt, PASSWORD_KEY_LENGTH, PASSWORD_SCRYPT_OPTIONS);
}

function getCookie(request, name) {
  const cookie = request.headers.cookie
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  return cookie ? cookie.slice(name.length + 1) : null;
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

function createSession(database, response, userId, secureCookie) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  database.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(hashToken(token), userId, expiresAt);
  response.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: secureCookie,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_MS
  });
}

function sessionUser(database, request) {
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return null;

  const session = database.prepare(`
    SELECT users.id, users.name, users.email, sessions.expires_at
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ?
  `).get(hashToken(token));

  if (!session) return null;
  if (session.expires_at <= Date.now()) {
    database.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
    return null;
  }
  return session;
}

function validEmail(value) {
  return typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function createApp(database, { secureCookie = process.env.NODE_ENV === "production" } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));

  const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many attempts. Please wait a little before trying again." }
  });

  app.get("/api/auth/session", (request, response) => {
    const user = sessionUser(database, request);
    response.json({ user: user ? publicUser(user) : null });
  });

  app.post("/api/auth/signup", authRateLimit, async (request, response, next) => {
    const name = typeof request.body?.name === "string" ? request.body.name.trim() : "";
    const email = typeof request.body?.email === "string" ? request.body.email.trim().toLowerCase() : "";
    const password = request.body?.password;

    if (!name || name.length > 80 || !validEmail(email) ||
      typeof password !== "string" || password.length < 10 || password.length > 128) {
      return response.status(400).json({ error: "Enter a name, a valid email address, and a password between 10 and 128 characters." });
    }

    try {
      const salt = randomBytes(PASSWORD_SALT_BYTES).toString("hex");
      const passwordHash = (await derivePassword(password, salt)).toString("hex");
      const result = database.prepare(`
        INSERT INTO users (name, email, password_salt, password_hash, created_at)
        VALUES (?, ?, ?, ?, ?)
      `).run(name, email, salt, passwordHash, Date.now());
      createSession(database, response, Number(result.lastInsertRowid), secureCookie);
      return response.status(201).json({
        user: { id: Number(result.lastInsertRowid), name, email }
      });
    } catch (error) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return response.status(409).json({ error: "An account with that email already exists." });
      }
      return next(error);
    }
  });

  app.post("/api/auth/login", authRateLimit, async (request, response, next) => {
    const email = typeof request.body?.email === "string" ? request.body.email.trim().toLowerCase() : "";
    const password = request.body?.password;
    if (!validEmail(email) || typeof password !== "string" || password.length > 128) {
      return response.status(400).json({ error: "Enter a valid email address and password." });
    }

    try {
      const user = database.prepare("SELECT id, name, email, password_salt, password_hash FROM users WHERE email = ?").get(email);
      const salt = user?.password_salt ?? DUMMY_SALT;
      const expectedHash = user ? Buffer.from(user.password_hash, "hex") : DUMMY_HASH;
      const actualHash = await derivePassword(password, salt);
      const matches = timingSafeEqual(expectedHash, actualHash);

      if (!user || !matches) {
        return response.status(401).json({ error: "Invalid email or password." });
      }

      createSession(database, response, user.id, secureCookie);
      return response.json({ user: publicUser(user) });
    } catch (error) {
      return next(error);
    }
  });

  app.post("/api/auth/logout", (request, response) => {
    const token = getCookie(request, SESSION_COOKIE);
    if (token) {
      database.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
    }
    response.clearCookie(SESSION_COOKIE, {
      httpOnly: true,
      secure: secureCookie,
      sameSite: "lax",
      path: "/"
    });
    response.status(204).end();
  });

  app.use("/api", (_request, response) => {
    response.status(404).json({ error: "API endpoint not found." });
  });

  app.use((error, _request, response, _next) => {
    console.error("Request failed:", error);
    if (error.type === "entity.parse.failed") {
      return response.status(400).json({ error: "Request body must contain valid JSON." });
    }
    return response.status(500).json({ error: "Unexpected server error." });
  });

  return app;
}
