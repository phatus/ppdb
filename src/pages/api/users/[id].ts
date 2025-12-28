import type { APIRoute } from 'astro';
import { updateUser, deleteUser, findUserById } from '../../../lib/db';

export const PUT: APIRoute = async ({ params, request }) => {
    const { id } = params;
    if (!id) return new Response(null, { status: 400 });

    try {
        const body = await request.json();

        const existing = await findUserById(id);
        if (!existing) {
            return new Response(JSON.stringify({ success: false, message: 'User not found' }), { status: 404 });
        }

        // Prepare updates
        const updates: any = {};
        if (body.name) updates.name = body.name;
        if (body.email !== undefined) updates.email = body.email;
        if (body.role) updates.role = body.role;
        if (body.password && body.password.trim() !== "") {
            updates.password = body.password; // In real app, hash this!
        }

        await updateUser(id, updates);

        return new Response(JSON.stringify({ success: true }), { status: 200 });

    } catch (e: any) {
        return new Response(JSON.stringify({ success: false, message: e.message }), { status: 500 });
    }
}

export const DELETE: APIRoute = async ({ params }) => {
    const { id } = params;
    if (!id) return new Response(null, { status: 400 });

    try {
        await deleteUser(id);
        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (e: any) {
        return new Response(JSON.stringify({ success: false, message: e.message }), { status: 500 });
    }
}
