import type { APIRoute } from 'astro';
import { findUserById } from '../../../lib/db';

export const GET: APIRoute = async ({ cookies }) => {
    const sessionId = cookies.get('sessionId')?.value;
    const userRole = cookies.get('userRole')?.value;

    if (!sessionId || !userRole) {
        return new Response(JSON.stringify({
            success: false,
            authenticated: false
        }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    // Find user by session ID
    const user = await findUserById(sessionId);

    return new Response(JSON.stringify({
        success: true,
        authenticated: true,
        user: {
            id: sessionId,
            role: userRole,
            name: user?.name || 'User',
            username: user?.username,
            email: user?.email || ''
        }
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
};
