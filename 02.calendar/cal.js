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

const title = firstDate.setLocale("en").toFormat("MMMM yyyy");
const width = 20;
const padding = Math.floor((width - title.length) / 2);
console.log(" ".repeat(padding) + title);
console.log("Su Mo Tu We Th Fr Sa");

let calendar = "";
calendar += "   ".repeat(firstDate.weekday % 7);
for (let date = firstDate; date <= lastDate; date = date.plus({ days: 1 })) {
  const isSaturday = date.weekday === 6;
  const isLastDay = date.day === lastDate.day;
  const separator = isSaturday || isLastDay ? "\n" : " ";
  calendar += date.day.toString().padStart(2) + separator;
}
process.stdout.write(calendar);
