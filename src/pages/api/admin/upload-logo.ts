import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';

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
        const formData = await request.formData();
        const file = formData.get('logo') as File;

        if (!file) {
            return new Response(JSON.stringify({
                success: false,
                message: 'No file uploaded'
            }), { status: 400 });
        }

        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        if (!validTypes.includes(file.type)) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Invalid file type. Only JPG and PNG are allowed.'
            }), { status: 400 });
        }

        // Validate file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
            return new Response(JSON.stringify({
                success: false,
                message: 'File too large. Max size is 2MB.'
            }), { status: 400 });
        }

        // Ensure upload directory exists
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        // Generate filename (keep it simple: school-logo.ext to easily replace)
        const extension = file.name.split('.').pop();
        const filename = `school-logo-${Date.now()}.${extension}`;
        const filePath = path.join(uploadDir, filename);

        // Write file
        const buffer = await file.arrayBuffer();
        fs.writeFileSync(filePath, Buffer.from(buffer));

        const publicUrl = `/uploads/${filename}`;

        return new Response(JSON.stringify({
            success: true,
            message: 'Logo uploaded successfully',
            url: publicUrl
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        console.error('Upload error:', e);
        return new Response(JSON.stringify({
            success: false,
            message: 'Server error during upload'
        }), { status: 500 });
    }
};
