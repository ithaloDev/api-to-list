import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';
import { TaskSchema, CreateTaskSchema, UpdateTaskSchema } from './schemas/TaskSchema';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API To-Do List',
      version: '1.0.0',
      description: 'API para gerenciar uma lista de tarefas',
    },
    components: {
      schemas: {
        Task: TaskSchema,
        CreateTask: CreateTaskSchema,
        UpdateTask: UpdateTaskSchema
      },
    },
  },
  apis: ['./src/interfaces/routes/*.ts', './src/interfaces/controllers/*.ts'],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Express) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};