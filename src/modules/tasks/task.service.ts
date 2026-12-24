import AppDataSource from "../../data-source";
import { Task } from "../../entities/Task";
import { NotFoundError } from "../../errors";
import { UserRepository } from "../users/user.service";

export const TaskRepository = AppDataSource.getRepository(Task)

export const TaskService = {
    async createTask(title: string, description: string, userId: string) {
        if(await UserRepository.findOne({where: {id: userId}})) {
            return TaskRepository.save({title, description, user: {id: userId}});
        }
        throw new NotFoundError("User not found");
    },

    async getAllTasksByUserId(userId: string) {
        if(await UserRepository.findOne({where: {id: userId}})) {
            return TaskRepository.find({where: {userId}});
        }
        throw new NotFoundError("User not found");
    },

    async getTaskById(taskId: string) {
        const task = await TaskRepository.findOne({where: {id: taskId}});
        if (!task) {
            throw new NotFoundError("Task not found");
        }
        return task;
    }
}