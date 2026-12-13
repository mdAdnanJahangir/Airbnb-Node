import express from 'express';;
import { Express } from 'express';


import { serverConfig } from './config'

import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';

import { genericErrorHandler } from './middlewares/error.middleware';

import logger from './config/logger.config';


const app: Express = express();

// regestering all the router and the routes to the app server object 
app.use('api/v1', v1Router);
app.use('api/v2', v2Router);



// after coz afre all the req logic has been done
app.use(genericErrorHandler);

app.listen(serverConfig.PORT, () => {
    logger.info(`Server is running on port ${serverConfig.PORT}`);
    logger.info('yooooo');
    
//          (async function i(){
//    const obj = {
//         name : "adnan",
//         age :18
//     }
//      const schema = z.object({
//         name:z.string(),
//         age:z.number().int().positive()
//      })

//      console.log(schema.parse(obj))
//     })();
    
   
})

