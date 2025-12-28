import type { APIRoute } from 'astro';
import { updateStudent } from '../../../lib/db';
import fs from 'node:fs/promises';
import path from 'node:path';

// Define a directory for uploads relative to the project root
// In a real deployment, ensure this path is writable
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

export const POST: APIRoute = async ({ request }) => {
    try {
        const formData = await request.formData();
        const studentId = formData.get('studentId') as string;

        if (!studentId) {
            return new Response(JSON.stringify({
                success: false,
                message: 'No student ID provided'
            }), { status: 400 });
        }

        // Define student-specific upload dir
        const studentDir = path.join(UPLOAD_DIR, studentId);

        // Ensure directory exists
        try {
            await fs.mkdir(studentDir, { recursive: true });
        } catch (err) {
            console.error("Failed to create upload directory", err);
            return new Response(JSON.stringify({ success: false, message: 'Server storage error' }), { status: 500 });
        }

        const documents: Record<string, string> = { ...{ kk: '', akta: '', skl: '', sertifikat: '' } };

        // Helper to save file
        const saveFile = async (file: File, type: string, index?: number) => {
            const buffer = Buffer.from(await file.arrayBuffer());
            const ext = path.extname(file.name);
            // Create a safe filename: type-timestamp.ext to avoid collisions
            const safeName = `${type}-${Date.now()}${index !== undefined ? `-${index}` : ''}${ext}`;
            const filePath = path.join(studentDir, safeName);
            await fs.writeFile(filePath, buffer);

            // Return public URL path
            return `/uploads/${studentId}/${safeName}`;
        };

        const kk = formData.get('kk') as File;
        if (kk && kk.size > 0) {
            documents['kk'] = await saveFile(kk, 'kk');
        }

        const akta = formData.get('akta') as File;
        if (akta && akta.size > 0) {
            documents['akta'] = await saveFile(akta, 'akta');
        }

        const skl = formData.get('skl') as File;
        if (skl && skl.size > 0) {
            documents['skl'] = await saveFile(skl, 'skl');
        }

        const pasFoto = formData.get('pasFoto') as File;
        let photoProfileUrl = '';
        if (pasFoto && pasFoto.size > 0) {
            documents['pasFoto'] = await saveFile(pasFoto, 'pasFoto');
            photoProfileUrl = documents['pasFoto'];
        }

        const certificates = formData.getAll('certificates') as File[];
        const certPaths: string[] = [];
        if (certificates.length > 0) {
            for (let i = 0; i < certificates.length; i++) {
                if (certificates[i].size > 0) {
                    const p = await saveFile(certificates[i], 'cert', i);
                    certPaths.push(p);
                }
            }
        }

        // Store certificates as a comma-separated string or just JSON stringify the whole documents object in DB
        // Our simplified DB structure might expect simple strings in the `documents` JSON column.
        // Let's store the list of certificates in the 'sertifikat' key as a JSON string or similar
        // if the UI expects a string, maybe "path1, path2". 
        // Admin UI likely iterates keys. Let's stick to storing the array if possible, 
        // but our logic in DB might be different. 
        // Let's just store the ARRAY of paths.
        documents['sertifikat'] = JSON.stringify(certPaths);

        console.log(`Saved uploads for student ${studentId}`, documents);

        // Update student record in DB
        // We read existing documents first to merge? Or just overwrite?
        // For simplicity, let's overwrite or merge if we fetched first.
        // But `updateStudent` does a partial update. 
        // We should probably first fetch existing if we want to support partial re-upload.
        // For now, assuming this is the main registration flow, we overwrite.
        const updates: any = { documents };
        if (photoProfileUrl) {
            updates.photoProfile = photoProfileUrl;
        }

        await updateStudent(studentId, updates);

        return new Response(JSON.stringify({
            success: true,
            message: 'Files uploaded successfully',
            data: documents
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e: any) {
        console.error('Upload error:', e);
        return new Response(JSON.stringify({
            success: false,
            message: 'File upload failed: ' + e.message
        }), { status: 500 });
    }
}
