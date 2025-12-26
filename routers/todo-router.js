import express from 'express';
import * as todoController from '../controllers/todo-controller.js';

export const todoRouter = express.Router();
// GET /todos: get all todos
todoRouter.get('/', todoController.getAllTodos);

todoRouter.get('/:id', (req, res, next) => {});
// POST /todos: create todo
todoRouter.post('/', todoController.createTodo);
todoRouter.patch('/:id', (req, res, next) => {});
todoRouter.delete('/:id', (req, res, next) => {});

// import { getAlltodos } from '../controllers/todo-controller.js';
// todoRouter.get('/', getAlltodos);
