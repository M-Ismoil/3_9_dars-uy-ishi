import fs from "fs";
import path from "path";

try{
    const source = path.join("uploads","avatar.png");
    const destinationDir = path.join("public", "images");
    const destination = path.join(destinationDir, "avatar.png");

    fs.renameSync(source, destination);

    console.log("Manzil o'zgartirildi!")
}catch (error){
    console.log("Xatolik: "+error.message);
}