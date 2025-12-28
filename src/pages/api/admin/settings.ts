import type { APIRoute } from 'astro';
import { getAppSettings, saveAppSettings } from '../../../lib/db';

export const GET: APIRoute = async () => {
    const settings = await getAppSettings();
    return new Response(JSON.stringify({
        success: true,
        settings
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
};

export const POST: APIRoute = async ({ request, cookies }) => {
    const sessionId = cookies.get('sessionId')?.value;
    const userRole = cookies.get('userRole')?.value;

    if (!sessionId || userRole !== 'admin') {
        return new Response(JSON.stringify({
            success: false,
            message: 'Unauthorized'
        }), {
            status: 403,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const body = await request.json();
        const { settings } = body;

        if (!settings) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Invalid settings data'
            }), { status: 400 });
        }

        await saveAppSettings(settings);

        return new Response(JSON.stringify({
            success: true,
            message: 'Settings updated successfully',
            settings
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Server error'
        }), { status: 500 });
    }
};
