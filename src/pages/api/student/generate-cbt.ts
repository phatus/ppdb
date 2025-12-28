import type { APIRoute } from 'astro';
import { getStudents, updateStudent } from '../../../lib/db';

export const POST: APIRoute = async ({ request, cookies }) => {
    const sessionId = cookies.get('sessionId')?.value;

    if (!sessionId) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Unauthorized'
        }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        const students = await getStudents();
        let count = 0;

        // Process sequentially to avoid race conditions or DB locks
        for (const student of students) {
            // Check status: 'terverifikasi' or 'accepted'
            const isVerified = student.status === 'terverifikasi' || student.status === 'accepted';

            if (isVerified && !student.cbtAccount) {
                // Generate 5-character credentials
                const suffix = student.nisn.toString().slice(-4);
                const user = `U${suffix}`; // e.g., U1234
                const pass = `P${suffix}`; // e.g., P1234

                await updateStudent(student.id, {
                    cbtAccount: user,
                    cbtPassword: pass
                });

                count++;
            }
        }

        return new Response(JSON.stringify({
            success: true,
            message: count > 0 ? `${count} Akun CBT Berhasil Dibuat` : 'Tidak ada siswa baru yang perlu digenerate',
            generatedCount: count
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        console.error("CBT Gen Error:", e);
        return new Response(JSON.stringify({
            success: false,
            message: e instanceof Error ? e.message : 'Internal Error'
        }), { status: 500 });
    }
};
