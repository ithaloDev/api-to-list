import Express from 'express';
import taskRoutes from './src/interfaces/routes/TaskRoute';
import { setupSwagger } from './src/swagger/swagger';

const app = Express();

app.use(Express.json());
app.use('/task', taskRoutes);

setupSwagger(app);

app.listen(4000, () => console.log("Server is running on port 4000"));