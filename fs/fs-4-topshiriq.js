import fs from "fs"; 

let file = 'test.css';

try{
    fs.unlinkSync(file);
}catch (error){
    console.log(`File topilmadi!`);
}