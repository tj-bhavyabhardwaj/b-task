import { Router } from "express";

import { UserController } from "./user.controller";
import { TaskController } from "../tasks/task.controller";

const userRouter = Router();

userRouter.post("/", UserController.createUser);
userRouter.get("/", UserController.getAllUsers);
userRouter.get("/:userId/tasks", TaskController.getAllTasksByUserId);

export default userRouter;