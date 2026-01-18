import path from "path";

let a = path.join("example","backup","data.txt")
const ext = path.extname(a);

console.log(ext);