import os from "os";
import fs from "fs";
import path from "path";

let obj = {
    platForm: os.platform(),
    cpu: os.cpus(),
    totalMem: os.totalmem(),
    freeMem: os.freemem()
}

try{
    const a = path.join("full","system-info.json");
    fs.writeFileSync(a,`${JSON.stringify(obj)}`);

    console.log("Faylga ma'lumotlar qo'shildi!");
}catch (error){
    console.log("Xatolik: "+error.message);
}