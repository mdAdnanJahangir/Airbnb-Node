import express from 'express';;
import { Express } from 'express';


import { serverConfig } from './config'

import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';

import { genericErrorHandler } from './middlewares/error.middleware';

import logger from './config/logger.config';

import sequelize from './db/models/sequelize';


const app: Express = express();

// regestering all the router and the routes to the app server object 
app.use('api/v1', v1Router);
app.use('api/v2', v2Router);



// after coz afre all the req logic has been done
app.use(genericErrorHandler);

app.listen(serverConfig.PORT, async () => {
    logger.info(`Server is running on port ${serverConfig.PORT}`);
    logger.info('yooooo');
     await sequelize.authenticate(); // Test the connection to the database
    logger.info('Database connection has been established successfully.');

   
})

