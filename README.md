# Tasks REST API

A REST API for tasks (full CRUD) built with **Node.js** and **Express 5**. Data is stored in memory, so it resets every time the server restarts.

## Features

- List, get, create, update and delete tasks
- Input validation with clear error messages
- Correct HTTP status codes (200, 201, 204, 400, 404, 500)
- Handling of invalid JSON and unknown routes

## Requirements

- [Node.js](https://nodejs.org/) 18 or higher
- npm

## Installation and usage

```bash
git clone https://github.com/Luiz-G-Porto/tasks-rest-api.git
cd tasks-rest-api
npm install
```

Development mode (restarts automatically with nodemon):

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

The server runs at `http://localhost:3000`. To use another port:

```bash
PORT=4000 npm start
```

## Endpoints

| Method | Route        | Description            | Success |
|--------|--------------|------------------------|---------|
| GET    | `/`          | Health check           | 200     |
| GET    | `/tasks`     | List all tasks         | 200     |
| GET    | `/tasks/:id` | Get a task by id       | 200     |
| POST   | `/tasks`     | Create a task          | 201     |
| PUT    | `/tasks/:id` | Update a task          | 200     |
| DELETE | `/tasks/:id` | Delete a task          | 204     |

### Task model

```json
{
  "id": 1,
  "title": "Study Node.js",
  "completed": false
}
```

### Examples with curl

List tasks:

```bash
curl http://localhost:3000/tasks
```

Create a task:

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write the README"}'
```

Mark a task as completed (the update is partial: send only the fields you want to change):

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

Delete a task:

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## Validation rules and errors

| Situation                                               | Status | Response                                              |
|---------------------------------------------------------|--------|-------------------------------------------------------|
| `id` is not a positive integer                          | 400    | `{"error": "The \"id\" must be a positive integer"}`  |
| `title` missing, empty or not a string (POST)           | 400    | message explaining the field                          |
| `title` invalid or `completed` not a boolean (PUT)      | 400    | message explaining the field                          |
| Malformed JSON in the request body                      | 400    | `{"error": "Invalid JSON in request body"}`           |
| Task not found                                          | 404    | `{"error": "Task not found"}`                         |
| Unknown route                                           | 404    | `{"error": "Route not found"}`                        |
| Unexpected error                                        | 500    | `{"error": "Internal server error"}`                  |

## Project structure

```
.
├── index.js          # application and routes
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Next steps

- Persist the data (JSON file or SQLite)
- Add automated tests with Jest and Supertest (the `app` is already exported for this)
- Pagination and filtering by `completed`
- API documentation with Swagger/OpenAPI
- Use `PATCH` for partial updates (the current `PUT` route already behaves as a partial update)

## License

ISC
