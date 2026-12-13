import { Request,Response } from "express";
import fs from 'fs/promises'


export const helloHandler = async (req:Request,res:Response,next:Function)=>{
    // try{
    //     await fs.readFile("hello");
    //     res.status(501).json({message:"hello"});

    // }catch(error){
    //     next(error);
    // }

    //after v 5 no need of try catch as it will automatically catch the error and pass it to the next function
       await fs.readFile("hello");
     res.status(501).json({message:"hello"});
}