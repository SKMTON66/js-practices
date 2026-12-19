#!/usr/bin/env node

import sqlite3 from "sqlite3";
import { run, get, close } from "./lib/promise_functions.js";

const db = new sqlite3.Database(":memory:");

run(
  db,
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
)
  .then(() => run(db, "INSERT INTO books (title) VALUES (?)", ["走れメロス"]))
  .then((result) => {
    console.log("自動採番されたID：", result.lastID);
    return get(db, "SELECT * FROM books WHERE id = ?", [result.lastID]);
  })
  .then((row) => {
    console.log("取得したレコード：", row);
  })
  .then(() => run(db, "DROP TABLE books"))
  .then(() => close(db));
