import fs from 'fs';

fs.appendFileSync("students.txt", `1-A\n2-B\n3-C\n4-D\n5-E\n`);

const data = fs.readFileSync("students.txt", "UTF-8");

console.log(data);