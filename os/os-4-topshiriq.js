import os from "os";

const data = os.cpus().map(item=>item.model);

console.log(data);