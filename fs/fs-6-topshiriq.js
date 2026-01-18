import fs, { mkdirSync } from "fs";

mkdirSync("./projects");

let lst = ["frontend","backend","database"];

for (let item of lst){
    mkdirSync("./projects/"+item);
}