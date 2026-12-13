// contails all config to run thes server
import dotenv from'dotenv';

type ServerConfig = {
    PORT : number
}


function loadEnv (){
dotenv.config();
console.log("env var loaded"); // load env variables  
}


loadEnv();

export const serverConfig : ServerConfig = {
    PORT : Number(process.env.PORT) || 3001
}





