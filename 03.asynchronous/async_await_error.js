#!/usr/bin/env node

import sqlite3 from "sqlite3";
import { run, get, close } from "./lib/promise_functions.js";

const db = new sqlite3.Database(":memory:");

async function errorRun() {
  await run(
    db,
    "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  );

  try {
    await run(db, "INSERT INTO books (title) VALUES (?)", [null]);
  } catch (err) {
    if (
      err.message ===
      "SQLITE_CONSTRAINT: NOT NULL constraint failed: books.title"
    ) {
      console.error("レコード追加時のエラーメッセージ：", err.message);
    } else {
      throw err;
    }
  }

  try {
    await get(db, "SELECT * FROM missing_table");
  } catch (err) {
    if (err.message === "SQLITE_ERROR: no such table: missing_table") {
      console.error("レコード取得時のエラーメッセージ：", err.message);
    } else {
      throw err;
    }
  }

  await run(db, "DROP TABLE books");
  await close(db);
}

errorRun();
