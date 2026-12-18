import path from 'path';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { checkConnection, pool, run, select } from './db';
import { ITask, Task } from './task';
import { validateTask } from './validator';

interface TaskRow {
  id: number;
  title: string;
  description: string | null;
  is_completed: number;
  created_at: Date;
}

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

async function listTasks(): Promise<Task[]> {
  const rows = await select<TaskRow>(
    'SELECT id, title, description, is_completed, created_at FROM tasks ORDER BY is_completed ASC, created_at DESC'
  );
  return rows.map((row) => Task.fromRow(row));
}

async function findTask(id: number): Promise<Task | null> {
  const rows = await select<TaskRow>(
    'SELECT id, title, description, is_completed, created_at FROM tasks WHERE id = ?',
    [id]
  );
  return rows.length ? Task.fromRow(rows[0]) : null;
}

function parseId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function stats(tasks: Task[]) {
  const completed = tasks.filter((task) => task.is_completed).length;
  return {
    total: tasks.length,
    completed,
    pending: tasks.length - completed,
    progress: tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  };
}

app.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await listTasks();
    res.render('index', { tasks, stats: stats(tasks), error: null });
  } catch (error) {
    next(error);
  }
});

app.post('/tasks/add', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload: Partial<ITask> = {
      title: req.body.title,
      description: req.body.description
    };
    const result = validateTask(payload);

    if (!result.valid) {
      const tasks = await listTasks();
      return res.status(400).render('index', { tasks, stats: stats(tasks), error: result.errors[0] });
    }

    await run('INSERT INTO tasks (title, description, is_completed) VALUES (?, ?, ?)', [
      String(payload.title).trim(),
      String(payload.description ?? '').trim(),
      false
    ]);
    return res.redirect('/');
  } catch (error) {
    return next(error);
  }
});

app.post('/tasks/:id/toggle', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.redirect('/');
    }
    await run('UPDATE tasks SET is_completed = NOT is_completed WHERE id = ?', [id]);
    return res.redirect('/');
  } catch (error) {
    return next(error);
  }
});

app.post('/tasks/:id/delete', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.redirect('/');
    }
    await run('DELETE FROM tasks WHERE id = ?', [id]);
    return res.redirect('/');
  } catch (error) {
    return next(error);
  }
});

app.get('/api/tasks', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await listTasks();
    res.json({ count: tasks.length, tasks: tasks.map((task) => task.toJSON()) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/tasks/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ error: 'Invalid task id' });
    }
    const task = await findTask(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json(task.toJSON());
  } catch (error) {
    return next(error);
  }
});

app.post('/api/tasks', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload: Partial<ITask> = {
      title: req.body.title,
      description: req.body.description ?? '',
      is_completed: req.body.is_completed === undefined ? false : req.body.is_completed
    };
    const result = validateTask(payload);

    if (!result.valid) {
      return res.status(400).json({ errors: result.errors });
    }

    const inserted = await run('INSERT INTO tasks (title, description, is_completed) VALUES (?, ?, ?)', [
      String(payload.title).trim(),
      String(payload.description ?? '').trim(),
      Boolean(payload.is_completed)
    ]);
    const task = await findTask(inserted.insertId);
    return res.status(201).json(task ? task.toJSON() : { id: inserted.insertId });
  } catch (error) {
    return next(error);
  }
});

app.put('/api/tasks/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ error: 'Invalid task id' });
    }

    const existing = await findTask(id);
    if (!existing) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const payload: Partial<ITask> = {
      title: req.body.title === undefined ? existing.title : req.body.title,
      description: req.body.description === undefined ? existing.description : req.body.description,
      is_completed: req.body.is_completed === undefined ? existing.is_completed : req.body.is_completed
    };
    const result = validateTask(payload);

    if (!result.valid) {
      return res.status(400).json({ errors: result.errors });
    }

    await run('UPDATE tasks SET title = ?, description = ?, is_completed = ? WHERE id = ?', [
      String(payload.title).trim(),
      String(payload.description ?? '').trim(),
      Boolean(payload.is_completed),
      id
    ]);
    const updated = await findTask(id);
    return res.json(updated ? updated.toJSON() : null);
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/tasks/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ error: 'Invalid task id' });
    }
    const result = await run('DELETE FROM tasks WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json({ deleted: true, id });
  } catch (error) {
    return next(error);
  }
});

app.use((req: Request, res: Response) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Not found' });
  }
  return res.status(404).send('Page not found');
});

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(error.message);
  if (req.path.startsWith('/api')) {
    return res.status(500).json({ error: 'Internal server error' });
  }
  return res.status(500).send('Internal server error');
});

const server = app.listen(PORT, async () => {
  const connected = await checkConnection();
  console.log(`TaskMaster is running on http://localhost:${PORT}`);
  console.log(connected ? 'Database connection established' : 'Database connection unavailable');
});

function shutdown() {
  server.close(() => {
    pool.end(() => process.exit(0));
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

export default app;
