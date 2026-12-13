import express from "express";
import helloRouter from './hello.router'


const v1Router = express.Router();

v1Router.use('/hello',helloRouter)// another router registering so again use 

export default v1Router;