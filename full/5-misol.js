import fs from "fs";
import path from "path";

let a = path.join("logs");

if (fs.existsSync(a)){
    console.log(`Logs papkasidagi fayllar soni: ${fs.readdirSync(a).length}`);
}else {
    console.log(`Bunday papka yo'q!`);
}