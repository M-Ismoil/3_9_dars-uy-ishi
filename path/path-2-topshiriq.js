import path from "path";

function getData(data){
    const obj = path.parse(data);

    let s = `Fayl nomi: ${obj.base}\nNomi (extsiz): ${obj.name}\nKengaytmasi: ${obj.ext}\nJoylashgan papka: ${obj.dir}`;

    return s;
}

const data = "C:/projects/app/index.js";

console.log(getData(data));