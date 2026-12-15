import {readFile, writeFile } from "node:fs/promises";
import path from "node:path";


// const file = path.join(import.meta.dirname, "tasks.json");
const file = "tasks.json"
const tasks = [{ id: 1, title: "Learn npm", done: true }];

await writeFile(file, JSON.stringify(tasks, null, 2));
// const raw = await readFile(file, "utf-8");
const raw = await readFile(file);
console.log(raw)
console.log(typeof raw)
const loaded = JSON.parse(raw);
console.log(loaded.length, loaded[0].title)
console.log(import.meta.dirname)