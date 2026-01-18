import fs from "fs";

const file = "./fs/fs-1-topshiriq.js";
try{
    if (fs.existsSync(file)){
        console.log(`Hajmi: ${fs.statSync(file).size}\nSana: ${fs.statSync(file).birthtime}`)
    }else{
        console.log(`Bunday fayl topilmadi!`);
    }
}catch (error){
    console.log(`Xatolik: ${error.message}`);
}