import fs from "fs";
import path from "path";

try{
    let a = path.join("storage", "images");
    if (!fs.existsSync(a)){
        let b = path.join("storage");
        fs.mkdirSync(b);
        fs.mkdirSync(a);
        console.log("Papkalar yaratildi!");
    }else{
        console.log("Papkalar mavjud!");
    }
}catch(error){
    console.log("Xatolik: "+error.message);
}