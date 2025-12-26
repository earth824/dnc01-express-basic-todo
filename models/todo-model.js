import fs from 'node:fs/promises';

const FILE_PATH = 'mock-data/todo.json';
const ENCODING = 'utf8';

const readTodoFromFile = async () => {
  const raw = await fs.readFile(FILE_PATH, ENCODING);
  const todos = JSON.parse(raw);
  return todos;
};

const saveTodoToFile = async data => {
  await fs.writeFile(FILE_PATH, JSON.stringify(data), ENCODING);
};

export const getAllTodos = async () => {
  // read old todo data from todo.json
  // const raw = await fs.readFile('mock-data/todo.json', 'utf8');
  // const todos = JSON.parse(raw);
  // return todos;
  const result = await readTodoFromFile();
  return result;
};

// input structure: { title: string }
// ex. createTodo( { title: 'Test' })
export const createTodo = async input => {
  // read old todo data from todo.json
  // data from readFile: json format ("[]")
  // const raw = await fs.readFile('mock-data/todo.json', 'utf8');
  // "[]" ===> []
  // const todos = JSON.parse(raw);

  const todos = await readTodoFromFile();

  // add new todo object into old todo array
  // todo model ==> { id: unique number, title: string }
  // Math.random()*10e9 ==> 0-0.99999*10e9 ==> 0-999,999,999.99999
  // Math.ceil ==> CEIL 0-999,999,999.99999 ==> 0, 1, 2, 3, ... 999,999,999
  // add to []
  const newTodo = {
    id: Math.ceil(Math.random() * 10e9),
    title: input.title
  };
  todos.push(newTodo); // new todo array: todos
  // todos: [newTodo]: convert [newTodo] to string ==> json stringify
  // await fs.writeFile('mock-data/todo.json', JSON.stringify(todos), 'utf8');
  await saveTodoToFile(todos);
};
