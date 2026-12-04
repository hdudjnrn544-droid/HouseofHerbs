import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import express from "express";
import { createApp } from "./app.js";
import { initializeDatabase } from "./database.js";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const databasePath = path.resolve(process.env.SQLITE_PATH ?? path.join(projectRoot, "data", "houseofherbs.sqlite"));
mkdirSync(path.dirname(databasePath), { recursive: true });

const database = new Database(databasePath);
initializeDatabase(database);

const app = createApp(database);
if (process.env.NODE_ENV === "production") {
  const distribution = path.join(projectRoot, "dist");
  const indexFile = path.join(distribution, "index.html");
  if (!existsSync(indexFile)) {
    throw new Error("Production assets are missing. Run npm run build before starting the server.");
  }
  app.use("/HouseofHerbs", express.static(distribution));
  app.get(/.*/, (request, response, next) => {
    if (request.path === "/") return response.redirect("/HouseofHerbs/");
    if (request.path.startsWith("/HouseofHerbs/")) return response.sendFile(indexFile);
    return next();
  });
}
const port = Number(process.env.API_PORT ?? 3001);
const server = app.listen(port, "0.0.0.0", () => {
  console.log(`House of Herbs API listening on http://localhost:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(() => {
      database.close();
      process.exit(0);
    });
  });
}
