import os from "os";

function getUpTimeFormat(time){
    let hour = Math.round(time/3600);
    let minut = Math.round((time%3600)/60);
    let secund = Math.round(time%60)
    return `${hour}-${minut}-${secund}`;
}

const time = os.uptime();

console.log(getUpTimeFormat(time));