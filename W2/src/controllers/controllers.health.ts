import { Request, Response } from "express";

export function controllerHealth(req: Request, res: Response){
    try{
        res.status(200).json({msg: "server is running 🚀"});
    }catch(error){
        res.status(500).json({msg: "internal server error"});
    }
}