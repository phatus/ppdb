import { findUserByUsername as dbFindUser, getUsers as dbGetUsers } from './db';
import type { User } from './db';

// Re-export User type
export type { User };

// For backward compatibility or simple checks where we might need the list (cached),
// but simplest is to just expose the async functions.
// However, existing code might expect synchronous `users` array or `validateUser`.
// We need to check usages.
// Based on previous file reads, usages seem to be in API routes (async).

// We will keep the export but make it empty or deprecated to avoid immediate break if imported, 
// but we should really fix consumption.
export const users: User[] = []; // Deprecated, use db functions

export async function findUserByUsername(username: string): Promise<User | undefined> {
    return dbFindUser(username);
}

export async function validateUser(username: string, password: string): Promise<User | null> {
    const user = await dbFindUser(username);
    if (user && user.password === password) {
        return user;
    }
    return null;
}
