import path from "path"; 

function getData(data){ 
    const obj = path.parse(data); 
    
    return obj; 
} 

const data = "/home/user/test/data.txt"; 

console.log(getData(data));