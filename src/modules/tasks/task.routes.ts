import { Router } from "express";
import { TaskController } from "./task.controller";

const taskRouter = Router();

taskRouter.post("/", TaskController.createTask);
taskRouter.get("/:taskId", TaskController.getTaskById);

export default taskRouter;