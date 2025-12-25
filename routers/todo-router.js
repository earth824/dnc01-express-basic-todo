import express from 'express';

export const todoRouter = express.Router();
todoRouter.get('/', (req, res, next) => {});
todoRouter.get('/:id', (req, res, next) => {});
todoRouter.post('/', (req, res, next) => {});
todoRouter.patch('/:id', (req, res, next) => {});
todoRouter.delete('/:id', (req, res, next) => {});
