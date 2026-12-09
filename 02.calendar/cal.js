#!/usr/bin/env node

import { DateTime } from "luxon";
import minimist from "minimist";

const today = DateTime.now();
const args = minimist(process.argv.slice(2), {
  alias: {
    year: "y",
    month: "m",
  },
});
const year = args.year ? args.year : today.year;
const month = args.month ? args.month : today.month;
const firstDate = DateTime.local(year, month, 1);
const lastDate = firstDate.endOf("month");
const space = "   ".repeat(firstDate.weekday % 7);
let calendar = space;

for (let date = firstDate; date <= lastDate; date = date.plus({ days: 1 })) {
  calendar += date.day.toString().padStart(2) + " ";

  if (date.weekday === 6 || date.hasSame(lastDate, "day")) {
    calendar += "\n";
  }
}

console.log(`${month}月 ${year}`.padStart(14));
console.log("日 月 火 水 木 金 土");
process.stdout.write(calendar);
