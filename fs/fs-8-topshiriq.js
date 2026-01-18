import fs from "fs";
import path from "path";

try{
    const files = fs.readdirSync("./fs");
    let i = 0;

    files.forEach(item=>{
        if (path.extname(item)==".txt"){
            i++;
        }
    });
    console.log(`Txt fayllar soni: ${i}`);
}catch (error){
    console.log(`Xatolik: ${error.message}`);
}