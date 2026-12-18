# School Field Training project - Grade 3, Semester 1
## Unit 18 - TaskMaster

Full-stack task management system built with Node.js, TypeScript, Express, EJS and MySQL.

## Features

- Add, complete, reopen and delete tasks from the browser
- Live counters and overall progress bar
- Responsive Bootstrap 5 interface with a custom theme
- REST API with full CRUD over tasks
- Server-side validation shared by the HTML form and the API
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
README.md
package.json
package-lock.json
jest.config.js
schema.sql
tsconfig.json
public/css/style.css
src/db.ts
src/server.ts
src/task.ts
src/validator.ts
src/__tests__/validator.test.ts
views/index.ejs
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

3. The app uses these database defaults: host `localhost`, port `3306`, user `root`, an empty password, and database `taskmaster_db`. It listens on port `5000` by default. If you need different values, set the environment variables in the same terminal session before starting the server. For example, in PowerShell:

```powershell
$env:DB_HOST = "localhost"
$env:DB_PORT = "3306"
$env:DB_USER = "root"
$env:DB_PASSWORD = ""
$env:DB_NAME = "taskmaster_db"
$env:PORT = "5000"
```

On macOS or Linux, use `export DB_HOST=localhost` and set the other variables the same way.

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
