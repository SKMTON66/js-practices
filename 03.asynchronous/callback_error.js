#!/usr/bin/env node

import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  () => {
    db.run("INSERT INTO books (title) VALUES (?)", [null], (err) => {
      console.error("レコード追加時のエラーメッセージ：", err.message);
      db.get("SELECT * FROM missing_table", (err) => {
        console.error("レコード取得時のエラーメッセージ：", err.message);
        db.run("DROP TABLE books", () => {
          db.close();
        });
      });
    });
  },
);
