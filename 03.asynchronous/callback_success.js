#!/usr/bin/env node

import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  () => {
    db.run("INSERT INTO books (title) VALUES (?)", ["走れメロス"], function () {
      console.log("自動採番されたID：", this.lastID);
      db.get("SELECT * FROM books WHERE id = ?", [this.lastID], (_err, row) => {
        console.log("取得したレコード：", row);
        db.run("DROP TABLE books", () => {
          db.close();
        });
      });
    });
  },
);
