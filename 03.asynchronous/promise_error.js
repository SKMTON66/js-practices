#!/usr/bin/env node

import sqlite3 from "sqlite3";
import { run, get, close } from "./lib/promise_functions.js";

const db = new sqlite3.Database(":memory:");

run(
  db,
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
)
  .then(() =>
    run(db, "INSERT INTO books (title) VALUES (?)", [null]).catch((err) => {
      console.error("レコード追加時のエラーメッセージ：", err.message);
    }),
  )
  .then(() =>
    get(db, "SELECT * FROM missing_table").catch((err) => {
      console.error("レコード取得時のエラーメッセージ：", err.message);
    }),
  )
  .then(() => run(db, "DROP TABLE books"))
  .then(() => close(db));
