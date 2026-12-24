#!/usr/bin/env node

import minimist from "minimist";
import sqlite3 from "sqlite3";
import MemoApp from "../lib/memo_app.js";
import MemoRepository from "../lib/memo_repository.js";

const db = new sqlite3.Database("memos.sqlite");
const args = minimist(process.argv.slice(2));
const options = Object.keys(args).filter((key) => key !== "_");
const repository = new MemoRepository(db);
const memoApp = new MemoApp(repository, options);

try {
  await memoApp.run();
} finally {
  await db.close;
}
