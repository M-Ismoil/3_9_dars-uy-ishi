import fs from 'fs';

let date = new Date()

let today = `${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}`;
let text = "Hello.";

fs.appendFileSync("diary.txt", `Date: ${today}\nText: ${text}\n\n`);