import { Request, Response } from "express";
import { TaskUseCase } from "../../application/usecases/TaskUseCase";
import { Task } from "../../core/entities/Task";


export class TaskController {
    constructor(private readonly taskUseCase: TaskUseCase) {
        this.createTask = this.createTask.bind(this);
        this.updateTask = this.updateTask.bind(this);
        this.deleteTask = this.deleteTask.bind(this);
        this.showTasks = this.showTasks.bind(this);
        this.getTaskById = this.getTaskById.bind(this);
        this.taskCompleted = this.taskCompleted.bind(this);
        this.showPendingTasks = this.showPendingTasks.bind(this);
        this.showCompletedTasks = this.showCompletedTasks.bind(this);
    }

    async createTask(req: Request, res: Response) {
        const { title, description } = req.body as Task;

        if (!title || !description) {
            res.status(400).json({ message: "Title and description are required" });
            return;
        }


        try {
            const task = await this.taskUseCase.createTask({ title, description });

            res.status(201).json(task);
        } catch (error) {
            if(error instanceof Error) {
                res.status(400).json({ message: error.message });
                return;
            }

            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async updateTask(req: Request, res: Response) {
        const { title, description, completed } = req.body as Task;
        const { id } = req.params as { id: string };

        if (!id || !title || !description) {
            res.status(400).json({ message: "Id, title, and description are required" });
            return;
        }

        try {
            const task = await this.taskUseCase.updateTask({ id, title, description, completed });

            res.status(200).json(task);
        } catch (error) {
            if(error instanceof Error) {
                res.status(400).json({ message: error.message });
                return;
            }

            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async deleteTask(req: Request, res: Response) {
        const { id } = req.params as { id: string };

        if (!id) {
            res.status(400).json({ message: "Id is required" });
            return;
        }

        try {
            await this.taskUseCase.deleteTask(id);
            res.status(200).send({message: "Task deleted"});
        } catch (error) {
            if(error instanceof Error) {
                res.status(400).json({ message: error.message });
                return;
            }

            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async showTasks(_req: Request, res: Response) {
        try {
            const tasks = await this.taskUseCase.showTasks();

            res.status(200).json(tasks);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async getTaskById(req: Request, res: Response) {
        const { id } = req.params as { id: string };

        if (!id) {
            res.status(400).json({ message: "Id is required" });
            return;
        }

        try {
            const task = await this.taskUseCase.getTaskById(id);
            res.status(200).json(task);
        } catch (error) {
            if(error instanceof Error) {
                res.status(400).json({ message: error.message });
                return;
            }

            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async taskCompleted(req: Request, res: Response) {
        const { id } = req.params as { id: string };

        if (!id) {
            res.status(400).json({ message: "Id is required" });
            return;
        }

        try {
            const task = await this.taskUseCase.taskCompleted(id);
            res.status(200).json(task);
        } catch (error) {
            if(error instanceof Error) {
                res.status(400).json({ message: error.message });
                return;
            }

            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async showPendingTasks(_req: Request, res:Response) {
        const tasks = await this.taskUseCase.showPendingTasks();
        try {

            res.status(200).json(tasks);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async showCompletedTasks(_req: Request, res: Response) {
        const tasks = await this.taskUseCase.showCompletedTasks();

        try {
            res.status(200).json(tasks);
        } catch(error) {
            console.error(error);
            res.status(500).json({message: "Internal server error"});
        }
    }
}