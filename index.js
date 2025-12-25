import express from 'express';
import { todoRouter } from './routers/todo-router.js';

const app = express();

app.use(express.json());

app.use('/todos', todoRouter);

app.use((err, req, res, next) => {});

const PORT = 8088;
app.listen(PORT, err => {
  if (err) return console.log(err);
  console.log(`server running on port: ${PORT}`);
});
