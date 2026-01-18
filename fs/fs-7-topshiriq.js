import fs from "fs";

try{
    if(fs.existsSync("./temp") && fs.readdirSync("./temp").length === 0){
        fs.rmdirSync("./temp");
        console.log("Temp nomli papka o'chirildi!")
    }else{
        console.log("Papka topilmadi, yoki papka ichida ma'lumotlar bor!")
    }
}catch (error){
    console.log(`Xatolik: ${error.message}`);
}