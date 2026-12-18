import mysql, { OkPacket, Pool } from 'mysql';

export const pool: Pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'taskmaster_db',
  charset: 'utf8mb4_unicode_ci',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export function select<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    pool.query(sql, params, (error, results) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(results as T[]);
    });
  });
}

export function run(sql: string, params: unknown[] = []): Promise<OkPacket> {
  return new Promise((resolve, reject) => {
    pool.query(sql, params, (error, results) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(results as OkPacket);
    });
  });
}

export function checkConnection(): Promise<boolean> {
  return new Promise((resolve) => {
    pool.query('SELECT 1', (error) => resolve(!error));
  });
}
