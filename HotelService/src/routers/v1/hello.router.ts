import express from 'express'
import { helloHandler } from '../../controllers/hello.controller';

const helloRouter = express.Router();

helloRouter.get('/', helloHandler)

export default helloRouter;

// res is so direct use case of builder design pattern 
// ever thoush who is returning res object ?
//corealtion id 