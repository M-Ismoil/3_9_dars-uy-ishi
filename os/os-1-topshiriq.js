import os from "os";

const all = Math.round(os.totalmem());
const full = Math.round(os.totalmem()-os.freemem());

const percentFull = Math.round((100*full)/all);
console.log(percentFull+"%");
