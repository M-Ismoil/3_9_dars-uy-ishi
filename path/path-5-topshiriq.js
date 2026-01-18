import path from "path";

function getNormal(data){
    return path.normalize(data);
}

const data = "users//jakhongir///desktop/project//index.js";

console.log(getNormal(data));