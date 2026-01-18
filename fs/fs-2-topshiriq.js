import fs from "fs"

let name = "A";
let age = 20;

fs.appendFileSync("user_info.txt",`{\n\tname: ${name},\n\tage: ${age}\n}\n`);