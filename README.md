# API controle de tarefas  

Uma API controle de tarefas que permitirá que os usuários criem, editem, excluam e marquem tarefas como concluídas entre outras funcionalidades. Ela foi desenvolvida com **Node.js**, **Express** e **TypeScript**.  

## 📌 Motivação  

Este projeto foi criado para aprimorar minhas habilidades em **desenvolvimento backend**, seguindo boas práticas de software. Ele adota os **princípios SOLID**, **arquitetura limpa** e conceitos de **design de software**, garantindo um código bem estruturado e escalável.  

## ✨ Funcionalidades  

✅ Criar uma nova tarefa  
✅ Atualizar uma tarefa existente  
✅ Deletar uma tarefa  
✅ Listar todas as tarefas  
✅ Buscar uma tarefa pelo ID  
✅ Marcar uma tarefa como concluída  
✅ Listar todas as tarefas pendentes  
✅ Listar todas as tarefas concluídas  

## 🚀 Instalação e Configuração  

### 📂 Passo a Passo  

1️⃣ **Clone o repositório**:  
```sh
git clone https://github.com/seu-usuario/api-to-do-list.git
cd api-to-do-list
```

2️⃣ **Instale as dependências**:  
```sh
yarn install
```

3️⃣ **Crie e configure o banco de dados no arquivo `.env`**:  
```
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco"
```

4️⃣ **Execute as migrações do Prisma**:  
```sh
npx prisma migrate dev
```

5️⃣ **Popule o banco de dados com dados iniciais**:  
```sh
npx ts-node prisma/seed.ts
```

6️⃣ **Inicie o servidor**:  
```sh
yarn dev
```

---

## 📖 Documentação da API  

A documentação da API é gerada automaticamente pelo **Swagger**. Após iniciar o servidor, acesse:  
🔗 **`http://localhost:4000/api-docs`** para visualizar a documentação interativa.  

![Swagger UI](src/docs/swagger-imagem.png)  

---

## 🔥 Endpoints  

### ➕ Criar uma nova tarefa  

- **URL**: `/task`  
- **Método**: `POST`  
- **Body**:  
  ```json
  {
    "title": "Estudar TypeScript",
    "description": "Estudar TypeScript por 2 horas"
  }
  ```  

### ✏️ Atualizar uma tarefa existente  

- **URL**: `/task/{id}`  
- **Método**: `PUT`  
- **Body**:  
  ```json
  {
    "title": "Estudar TypeScript",
    "description": "Estudar TypeScript por 3 horas",
    "completed": true
  }
  ```  

### ❌ Deletar uma tarefa  

- **URL**: `/task/{id}`  
- **Método**: `DELETE`  

### 📜 Listar todas as tarefas  

- **URL**: `/task`  
- **Método**: `GET`  

### 🔍 Buscar uma tarefa pelo ID  

- **URL**: `/task/search/{id}`  
- **Método**: `GET`  

### ✅ Marcar uma tarefa como concluída  

- **URL**: `/task/{id}/complete`  
- **Método**: `PUT`  

### 📌 Listar todas as tarefas pendentes  

- **URL**: `/task/pending/all`  
- **Método**: `GET`  

### 🎯 Listar todas as tarefas concluídas  

- **URL**: `/task/completed/all`  
- **Método**: `GET`  

---  

### 📌 **Criado por [Ithalo Dev](https://github.com/ithaloDev)** 🚀  