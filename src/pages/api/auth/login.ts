import type { APIRoute } from 'astro';
import { validateUser } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
    try {
        const data = await request.json();
        const { username, password, role } = data;

        // Validate user credentials
        const user = await validateUser(username, password);

        if (!user) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Invalid username or password'
            }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if role matches
        if (user.role !== role.toLowerCase()) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Invalid role for this user'
            }), {
                status: 403,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Create session
        cookies.set('sessionId', user.id, {
            path: '/',
            httpOnly: true,
            secure: import.meta.env.PROD,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 // 24 hours
        });

        cookies.set('userRole', user.role, {
            path: '/',
            httpOnly: true,
            secure: import.meta.env.PROD,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24
        });

        // Return success with redirect URL
        const redirectUrl = user.role === 'admin' ? '/admin/overview' : '/dashboard';

        return new Response(JSON.stringify({
            success: true,
            redirectUrl,
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                name: user.name
            }
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Server error'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
};
