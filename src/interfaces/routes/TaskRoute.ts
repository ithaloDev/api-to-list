import { Router } from "express";
import { TaskRepository } from "../../persistence/repositories/TaskRepository";
import { TaskUseCase } from "../../application/usecases/TaskUseCase";
import { TaskController } from "../controllers/TaskController";

const taskRepository = new TaskRepository();
const taskUseCase = new TaskUseCase(taskRepository);
const taskController = new TaskController(taskUseCase);

const router = Router();

/**
 * @swagger
 * /task:
 *   post:
 *     summary: Cria uma nova tarefa
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTask'
 *     responses:
 *       201:
 *         description: Tarefa criada com sucesso
 *       400:
 *         description: Erro na requisição
 *       500:
 *         description: Error no Servidor
 */
router.post("/", taskController.createTask);

/**
 * @swagger
 * /task/{id}:
 *   put:
 *     summary: Atualiza uma tarefa existente
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID da tarefa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTask'
 *     responses:
 *       200:
 *         description: Tarefa atualizada com sucesso
 *       400:
 *         description: Erro na requisição
 *       500:
 *         description: Error no Servidor
 */
router.put("/:id", taskController.updateTask);

/**
 * @swagger
 * /task/{id}:
 *   delete:
 *     summary: Deleta uma tarefa existente
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID da tarefa
 *     responses:
 *       200:
 *         description: Tarefa deletada com sucesso
 *       400:
 *         description: Erro na requisição
 *       500:
 *         description: Error no Servidor
 */
router.delete("/:id", taskController.deleteTask);

/**
 * @swagger
 * /task:
 *   get:
 *     summary: Lista todas as tarefas
 *     tags: [Task]
 *     responses:
 *       200:
 *         description: Lista de tarefas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 */
router.get("/", taskController.showTasks);

/**
 * @swagger
 * /task/search/{id}:
 *   get:
 *     summary: Busca uma tarefa pelo ID
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID da tarefa
 *     responses:
 *       200:
 *         description: Tarefa encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Erro na requisição
 *       500:
 *         description: Error no Servidor
 */
router.get("/search/:id", taskController.getTaskById);

/**
 * @swagger
 * /task/{id}/complete:
 *   put:
 *     summary: Marca uma tarefa como concluída
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID da tarefa
 *     responses:
 *       200:
 *         description: Tarefa marcada como concluída
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Erro na requisição
 *       500:
 *         description: Error no Servidor
 */
router.put("/:id/complete", taskController.taskCompleted);

/**
 * @swagger
 * /task/pending/all:
 *   get:
 *     summary: Lista todas as tarefas pendentes
 *     tags: [Task]
 *     responses:
 *       200:
 *         description: Lista de tarefas pendentes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 */
router.get("/pending/all", taskController.showPendingTasks);

/**
 * @swagger
 * /task/completed/all:
 *   get:
 *     summary: Lista todas as tarefas concluídas
 *     tags: [Task]
 *     responses:
 *       200:
 *         description: Lista de tarefas concluídas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 */
router.get("/completed/all", taskController.showCompletedTasks);

export default router;