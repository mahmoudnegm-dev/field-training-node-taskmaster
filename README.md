# TaskMaster

> **School Field Training project** - Grade 3, Semester 1 (Programming specialization).
> TaskMaster - full-stack task management app, built with Node.js, TypeScript, Express and MySQL.

Full-stack task management system built with Node.js, TypeScript, Express, EJS and MySQL.

## Features

- Add, complete, reopen and delete tasks from the browser
- Live counters and overall progress bar
- Responsive Bootstrap 5 interface with a custom theme
- REST API with full CRUD over tasks
- Server side validation shared by the HTML form and the API
- Every SQL statement is parameterized

## Stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js 18+ |
| Language | TypeScript |
| Server | Express 4 |
| Views | EJS + Bootstrap 5 |
| Database | MySQL / MariaDB |
| Driver | mysql |
| Tests | Jest + ts-jest |

## Project structure

```
taskmaster-app/
  public/css/style.css
  src/
    db.ts
    server.ts
    task.ts
    validator.ts
    __tests__/validator.test.ts
  views/index.ejs
  jest.config.js
  schema.sql
  tsconfig.json
```

## Requirements

- Node.js 18 or newer
- MySQL 8 or MariaDB 10.4 or newer
- phpMyAdmin (optional, for importing the schema)

## Setup

1. Install the dependencies:

```
npm install
```

2. Create the database and the `tasks` table. Either import `schema.sql` in phpMyAdmin, or run:

```
mysql -u root -p < schema.sql
```

3. Set the connection details if they differ from the defaults (`localhost`, port `3306`, user `root`, empty password, database `taskmaster_db`):

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=taskmaster_db
PORT=5000
```

4. Build and start the server:

```
npm run build
npm start
```

The application runs on http://localhost:5000

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server in watch mode with ts-node-dev |
| `npm run build` | Compile TypeScript from `src` to `dist` |
| `npm start` | Run the compiled server from `dist/server.js` |
| `npm test` | Run the Jest test suite |

## Routes

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Task list and add form |
| POST | `/tasks/add` | Create a task from the form |
| POST | `/tasks/:id/toggle` | Toggle the completed status |
| POST | `/tasks/:id/delete` | Delete a task from the form |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks/:id` | Read one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Author

ENG Mahmoud Negm - Designed by Mahmoud Negm
