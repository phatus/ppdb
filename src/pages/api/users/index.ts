import type { APIRoute } from 'astro';
import { getUsers, saveUser, findUserByUsername } from '../../../lib/db';
import { randomUUID } from 'node:crypto';

export const GET: APIRoute = async () => {
    try {
        const users = await getUsers();
        // Remove passwords from response
        const safeUsers = users.map(u => {
            const { password, ...rest } = u;
            return rest;
        });

        return new Response(JSON.stringify(safeUsers), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (e: any) {
        return new Response(JSON.stringify({ message: e.message }), { status: 500 });
    }
}

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.username || !body.password || !body.name || !body.role) {
            return new Response(JSON.stringify({ success: false, message: 'Missing required fields' }), { status: 400 });
        }

        // Check uniqueness
        const existing = await findUserByUsername(body.username);
        if (existing) {
            return new Response(JSON.stringify({ success: false, message: 'Username already taken' }), { status: 400 });
        }

        const newUser = {
            id: randomUUID(),
            username: body.username,
            password: body.password, // In real app, hash this!
            role: body.role,
            name: body.name,
            email: body.email || null
        };

        // @ts-ignore - DB helper expects User interface
        await saveUser(newUser);

        return new Response(JSON.stringify({ success: true, user: newUser }), { status: 201 });

    } catch (e: any) {
        return new Response(JSON.stringify({ success: false, message: e.message }), { status: 500 });
    }
}
