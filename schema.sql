CREATE DATABASE IF NOT EXISTS taskmaster_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE taskmaster_db;

DROP TABLE IF EXISTS tasks;

CREATE TABLE tasks (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  description TEXT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tasks_is_completed (is_completed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO tasks (title, description, is_completed) VALUES
  ('Design the dashboard layout', 'Sketch the main dashboard and review it with the team', FALSE),
  ('Import the database schema', 'Run schema.sql in phpMyAdmin and confirm the tasks table', TRUE),
  ('Write the Jest tests', 'Cover the task validator with four unit tests', FALSE);
