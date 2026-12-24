import { Request, Response } from "express";
import { TaskService } from "./task.service";
import { BadRequestError } from "../../errors";

export const TaskController = {
    async createTask(req: Request, res: Response) {
        const { title, description, userId } = req.body;

        if(!title || !description || !userId) throw new BadRequestError("Please provide all the required fields");
        const task = await TaskService.createTask(title, description, userId);
        res.status(201).json({message:"task created", task});
    },

    async getAllTasksByUserId(req: Request, res: Response) {
        const { userId } = req.params;
        if(typeof userId !== 'string') throw new BadRequestError("Invalid userId")
        const tasks = await TaskService.getAllTasksByUserId(userId);
        res.status(200).json({message:"tasks fetched successfully", tasks});
    },

    async getTaskById(req: Request, res: Response) {
        const { taskId } = req.params;
        if(typeof taskId !== 'string') throw new BadRequestError("Invalid taskId");
        const task = await TaskService.getTaskById(taskId);
        res.status(200).json({message:"task fetched successfully", task});

    }
}