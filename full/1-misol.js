import fs from "fs";
import path from "path";

let a = path.join("full","data")
let b = path.join(a,"info.txt")
try{
    if(!fs.existsSync(a)){
        fs.mkdirSync(a);
        fs.appendFileSync(b,"Hello Node.js");
        console.log("Papka yaratildi va fayl qo'shildi!");
    }else{
        console.log("Bunday papka bor!");
    }
}catch(error){
    console.log("Xatolik: "+error.message);
}