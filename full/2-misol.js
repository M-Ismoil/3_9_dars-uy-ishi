import fs from "fs";
import path from "path";

function getName(){
    let a = path.join("full","data","info.txt")
    try{
        if(fs.existsSync(a)){
            const data = fs.readFileSync(a, "UTF-8");
            console.log("Fayl ichidagi ma'lumot: "+data);
            console.log("Fayl joylashgan papka: "+path.dirname(a))
        }else{
            console.log("Bunday papka yo'q!");
        }
    }catch(error){
        console.log("Xatolik: "+error.message);
    }
}

getName();