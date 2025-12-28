import type { APIRoute } from 'astro';
import { updateUser } from '../../../lib/db';

export const GET: APIRoute = async () => {
    return new Response(JSON.stringify({ message: "Update endpoint exists" }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
    });
}


export const POST: APIRoute = async ({ request, cookies }) => {
    const sessionId = cookies.get('sessionId')?.value;
    const userRole = cookies.get('userRole')?.value;

    if (!sessionId || !userRole) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Unauthorized'
        }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const body = await request.json();
        const { name, username, email } = body;

        // Basic Validation
        if (!name || name.length < 2) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Name must be at least 2 characters long'
            }), { status: 400 });
        }

        if (!username || username.length < 4) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Username must be at least 4 characters long'
            }), { status: 400 });
        }

        // Update user data
        const updatedUser = await updateUser(sessionId, {
            name,
            username,
            email
        });

        if (!updatedUser) {
            return new Response(JSON.stringify({
                success: false,
                message: 'User not found'
            }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return new Response(JSON.stringify({
            success: true,
            user: {
                id: sessionId,
                role: userRole,
                name: updatedUser.name,
                username: updatedUser.username,
                email: updatedUser.email
            }
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Invalid request body'
        }), { status: 400 });
    }
};
