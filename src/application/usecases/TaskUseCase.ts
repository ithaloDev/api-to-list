import { ITaskRepository } from "../../core/repositories/ITaskRepository";
import { CreateTaskDTO } from "./CreateTaskDTO";
import { UpdateTaskDTO } from "./UpdateTaskDTO";

export class TaskUseCase {
    constructor(private readonly taskRepository: ITaskRepository) { }

    async createTask(createTask: CreateTaskDTO) {
        const { title, description } = createTask;

        if (title.trim() === '' || description.trim() === '') {
            throw new Error('Title and description cannot be empty');
        }

        const taskExists = await this.taskRepository.getTaskByTitle(title);

        if (taskExists) {
            throw new Error('Task already exists');
        }

        const task = await this.taskRepository.createTask({ title, description });

        return task;
    }

    async updateTask(updateTask: UpdateTaskDTO) {
        const { id, title, description, completed } = updateTask;
        const taskExists = await this.taskRepository.getTaskById(id);


        if (id.length !== 36) {
            throw new Error('Id is invalid');
        } else if (!taskExists) {
            throw new Error('Task not found');
        } else if (title.trim() === '' || description.trim() === '') {
            throw new Error('Title and description cannot be empty');
        }

        const task = await this.taskRepository.updateTask({ id, title, description, completed });

        return task;
    }

    async deleteTask(id: string) {
        if (id.length !== 36) {
            throw new Error('Id is invalid');
        } 

        const taskExists = await this.taskRepository.getTaskById(id);

        if (!taskExists) {
            throw new Error('Task not found');
        }

        return await this.taskRepository.deleteTask(id);
    }

    async showTasks() {
        return await this.taskRepository.showTasks();
    }

    async getTaskById(id: string) {
        if (id.length !== 36) {
            throw new Error('Id is invalid');
        }
    
        const taskExists = await this.taskRepository.getTaskById(id);
    
        if (!taskExists) {
            throw new Error('Task not found');
        }
    
        return await this.taskRepository.getTaskById(id);
    }

    async taskCompleted(id: string) {
        if (id.length !== 36) {
            throw new Error('Id is invalid');
        }

        const taskExists = await this.taskRepository.getTaskById(id);

        if (!taskExists) {
            throw new Error('Task not found');
        }

        const updatedTask = await this.taskRepository.updateTask({
            id,
            title: taskExists.title,
            description: taskExists.description,
            completed: true
        });

        return updatedTask;
    }

    async showPendingTasks() {
        const tasks = await this.taskRepository.showTasks();
        const tasksPending = tasks.filter(task => !task.completed);

        return tasksPending;
    }

    async showCompletedTasks() {
        const tasks = await this.taskRepository.showTasks();
        const tasksPending = tasks.filter(task => task.completed);

        return tasksPending;
    }
}