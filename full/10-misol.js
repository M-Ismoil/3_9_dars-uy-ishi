import fs from "fs";
import path from "path";
import os from "os";

try{
    let a = path.join("full","system");
    let b = path.join("full","system","diagnostics.txt");

    fs.mkdirSync(a);

    let obj = {
        osType: os.platform(),
        architecture: os.arch(),
        cpu: os.cpus(),
        upTime: `${os.uptime()} sekund`,
        homeDirectory: os.homedir(),
        currentUserName: os.userInfo().username
    }

    const content = `OS: ${obj.osType}\nArchitecture: ${obj.architecture}\nCPU: ${JSON.stringify(obj.cpu)}\nUptime: ${obj.upTime}\nHome directory: ${obj.homeDirectory}\nCurrent user name: ${obj.currentUserName}\n`;

    fs.appendFileSync(b,content.trim());
}catch (error){
    console.log("Xatolik: "+error.message);
}