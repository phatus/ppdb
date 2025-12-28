import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';
import path from 'path';

// Use absolute path to ensure DB is found regardless of execution context
const dbPath = path.resolve(process.cwd(), 'app.db');

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });
