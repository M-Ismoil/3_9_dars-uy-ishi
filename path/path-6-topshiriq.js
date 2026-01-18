import path from "path";

function createData(lst){
    return path.resolve(...lst);
}

let lst = ["project","src","utils","helper.js"];

console.log(createData(lst));