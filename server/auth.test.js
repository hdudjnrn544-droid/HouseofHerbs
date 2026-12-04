import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import Database from "better-sqlite3";
import { createApp } from "./app.js";
import { initializeDatabase } from "./database.js";

const database = new Database(":memory:");
initializeDatabase(database);
const server = createApp(database, { secureCookie: false }).listen(0, "127.0.0.1");
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  database.close();
});

test("signup, login, and logout persist an authenticated SQLite account", async () => {
  const signupResponse = await fetch(`${baseUrl}/api/auth/signup`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Herb Member",
      email: "HERB@example.com",
      password: "a-secure-password"
    })
  });
  assert.equal(signupResponse.status, 201);
  const { user } = await signupResponse.json();
  assert.equal(user.email, "herb@example.com");
  const cookie = signupResponse.headers.get("set-cookie").split(";", 1)[0];
  const storedUser = database.prepare("SELECT password_salt, password_hash FROM users WHERE id = ?").get(user.id);
  assert.notEqual(storedUser.password_hash, "a-secure-password");

  const sessionResponse = await fetch(`${baseUrl}/api/auth/session`, {
    headers: { cookie }
  });
  assert.equal((await sessionResponse.json()).user.id, user.id);

  const duplicateResponse = await fetch(`${baseUrl}/api/auth/signup`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Second Member",
      email: "herb@example.com",
      password: "a-secure-password"
    })
  });
  assert.equal(duplicateResponse.status, 409);

  const rejectedLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: user.email, password: "wrong-password" })
  });
  assert.equal(rejectedLogin.status, 401);

  const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: user.email, password: "a-secure-password" })
  });
  assert.equal(loginResponse.status, 200);
  const loginCookie = loginResponse.headers.get("set-cookie").split(";", 1)[0];
  assert.equal((await loginResponse.json()).user.id, user.id);

  const logoutResponse = await fetch(`${baseUrl}/api/auth/logout`, {
    method: "POST",
    headers: { cookie: loginCookie }
  });
  assert.equal(logoutResponse.status, 204);
  const expiredSessionResponse = await fetch(`${baseUrl}/api/auth/session`, {
    headers: { cookie: loginCookie }
  });
  assert.equal((await expiredSessionResponse.json()).user, null);
});

test("signup rejects passwords shorter than ten characters", async () => {
  const response = await fetch(`${baseUrl}/api/auth/signup`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Herb Member",
      email: "short@example.com",
      password: "short"
    })
  });
  assert.equal(response.status, 400);
});
