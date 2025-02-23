import { Task } from "../entities/Task";

export interface ITaskRepository {
    showTasks(): Promise<Task[]>;
    createTask(task: Task): Promise<Task>;
    updateTask(task: Task): Promise<Task>;
    deleteTask(id: string): Promise<any>;
    getTaskById(id: string): Promise<Task | null>;
    getTaskByTitle(title: string): Promise<Task | null>;
}