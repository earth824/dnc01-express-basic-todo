- Init Node.js Project
- Install express
- Add script start: index.js
- Create express server, LISTEN 8088
- Apply express json middleware (index.js)
- Apply error handling middleware (index.js)
- Create todo-router.js and create router level middleware in it
- Binding todo router middleware to app object (PATH: /todos)
- Register todo CRUD Endpoint

  - GET /todos
  - GET /todos/:id
  - POST /todos
  - PATCH /todos/:id
  - DELETE /todos/:id

- todo data { id: 1, title: 'Learning Node.js' } store todo.json
- Create controller
- Get all todo : reponse ==> array of todos in todo.json
- Create todo check title is not empty
