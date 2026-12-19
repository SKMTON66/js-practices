#!/usr/bin/env node

import sqlite3 from "sqlite3";
import { run, get, close } from "./lib/promise_functions.js";

const db = new sqlite3.Database(":memory:");

async function successRun() {
  await run(
    db,
    "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  );
  const result = await run(db, "INSERT INTO books (title) VALUES (?)", [
    "走れメロス",
  ]);
  console.log("自動採番されたID：", result.lastID);
  const row = await get(db, "SELECT * FROM books WHERE id = ?", [
    result.lastID,
  ]);
  console.log("取得したレコード：", row);
  await run(db, "DROP TABLE books");
  await close(db);
}

successRun();
