import * as todoModel from '../models/todo-model.js';

export const getAllTodos = async (req, res, next) => {
  const result = await todoModel.getAllTodos();
  res.json(result);
};

export const createTodo = async (req, res, next) => {
  const { title } = req.body;
  // validate incomming data
  // possible title: undefined, null, boolean, number, empty string, "         ", array, object, nested array and object
  // wanted title: string with text
  // !title remove possible: undefined, null, empty string;
  // typeof !== string remove possible: boolean, number, array, object, nested array and object, undefined, null

  if (title === undefined) {
    return res.status(400).json({ message: 'title is required' });
  }

  if (typeof title !== 'string' || title.trim() === '') {
    // sent error
    return res.status(400).json({ message: 'invalid title value' });
  }
  await todoModel.createTodo({ title });
  res.json({ message: 'created todo successfully' });
};

// export object: { getAlltodos: getAlltodos } ==> { getAlltodos: (req, res, next) => {}}

// export { getAlltodos as gat }
// export object: { gat: getAlltodos } ==> { gat: (req, res, next) => {}}
