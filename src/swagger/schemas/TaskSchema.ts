export const TaskSchema = {
    type: 'object',
    required: ['title', 'description'],
    properties: {
        id: {
            type: 'string',
            description: 'ID da tarefa',
            example: '123e4567-e89b-12d3-a456-426614174000',
        },
        title: {
            type: 'string',
            description: 'Título da tarefa',
            example: 'Estudar Ingles',
        },
        description: {
            type: 'string',
            description: 'Descrição da tarefa',
            example: 'Estudar Ingles ás 19:00 da noite',
        },
        completed: {
            type: 'boolean',
            description: 'Status de conclusão da tarefa',
            example: true,
        }
    }
};

export const CreateTaskSchema = {
    type: 'object',
    required: ['title', 'description'],
    properties: {
        title: {
            type: 'string',
            description: 'Título da tarefa',
            example: 'Estudar Ingles',
        },
        description: {
            type: 'string',
            description: 'Descrição da tarefa',
            example: 'Estudar Ingles ás 19:00 da noite',
        }
    }
};

export const UpdateTaskSchema = {
    type: 'object',
    required: ['title', 'description'],
    properties: {
        title: {
            type: 'string',
            description: 'Título da tarefa',
            example: 'Estudar Ingles',
        },
        description: {
            type: 'string',
            description: 'Descrição da tarefa',
            example: 'Estudar Ingles ás 19:00 da noite',
        },
        completed: {
            type: 'boolean',
            description: 'Status de conclusão da tarefa',
            example: true,
        }
    }
};