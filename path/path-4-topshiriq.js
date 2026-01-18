import path from "path";

function isTrue(data){
    return path.isAbsolute(data);
}

const data1 = "/users/test/a.js";
const data2 = "users/test/a.js";

console.log(isTrue(data1));
console.log(isTrue(data2));