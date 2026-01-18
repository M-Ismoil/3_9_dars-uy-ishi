import fs from "fs";

try{
    if (fs.existsSync("./fs/config.json")===false){
        fs.writeFileSync("config.json","");
        console.log("Fayl yaratildi!");
    }else{
        console.log(`Bu fayl bor!`);
    }
}catch (error){
    console.log(`Xatolik: ${error.message}`);
}