import { Task } from "../../core/entities/Task";
import { ITaskRepository } from "../../core/repositories/ITaskRepository";
import prisma from "../database/prismaClient";

export class TaskRepository implements ITaskRepository{
    async createTask(task: Task) {
        return await prisma.task.create({
            data: {
                title: task.title,
                description: task.description
            }
        });
    }

    async showTasks() {
        return await prisma.task.findMany();
    }

    async updateTask(task: Task) {
        return await prisma.task.update({
            where: { id: task.id },
            data: {
                title: task.title,
                description: task.description,
                completed: task.completed
            }
        });
    }

    async deleteTask(id: string) {
        return await prisma.task.delete({
            where: { id }
        });
    }

    async getTaskById(id: string) {
        return await prisma.task.findUnique({
            where: { id }
        })
    }

    async getTaskByTitle(title: string) {
        return await prisma.task.findUnique({
            where: { title }
        });
    }
}