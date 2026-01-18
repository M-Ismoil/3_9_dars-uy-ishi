import os from "os";

const data = os.networkInterfaces();

let address = ""

for (let d in data){
    data[d].forEach(item=>{
        if(item.family==='IPv4'){
            console.log(`${d}: ${item.address}`);
        }
    })
}