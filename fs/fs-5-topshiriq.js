import fs from "fs";

try{
    fs.renameSync("draft.txt", "final.txt");
}catch (error){
    console.log("File topilmadi!");
}