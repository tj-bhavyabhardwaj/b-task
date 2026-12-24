import { Request, Response } from "express";
import { UserService } from "./user.service";
import { BadRequestError } from "../../errors";

export const UserController = {
    async createUser(req:Request, res:Response){
        const {name,email} = req.body;
        if(!name || !email) throw new BadRequestError("Name and email are required")
        const user = await UserService.createUser(name,email);
        res.status(201).json({message:"User created successfully",data:user});
    },

    async getAllUsers(req:Request, res:Response){
        const users = await UserService.getAllUsers();
        res.status(200).json({message:"Users fetched successfully",data:users});
    }
}