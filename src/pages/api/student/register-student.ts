import type { APIRoute } from 'astro';
import { getStudents, saveStudent, updateStudent, findStudentByNisn } from '../../../lib/db';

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
        const body = await request.json();

        // Basic validation
        const requiredFields = ['fullName', 'nisn', 'dob', 'gender', 'address', 'city', 'province', 'parentEmail', 'phone', 'category', 'schoolOrigin'];
        const missingFields = requiredFields.filter(field => !body[field]);

        if (missingFields.length > 0) {
            return new Response(JSON.stringify({
                success: false,
                message: `Missing required fields: ${missingFields.join(', ')}`
            }), { status: 400 });
        }

        // Check for duplicate NISN
        const existingStudent = await findStudentByNisn(body.nisn);
        if (existingStudent) {
            return new Response(JSON.stringify({
                success: false,
                message: `NISN sudah terdaftar atas nama siswa ${existingStudent.fullName}`
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newStudent = {
            id: Date.now().toString(),
            ...body,
            registeredAt: new Date().toISOString(),
            status: 'pending', // pending, accepted, rejected
            createdBy: sessionId
        };

        await saveStudent(newStudent);

        return new Response(JSON.stringify({
            success: true,
            message: 'Student registered successfully',
            student: newStudent
        }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Invalid request body'
        }), { status: 400 });
    }
};

export const GET: APIRoute = async ({ request, cookies }) => {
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

    const url = new URL(request.url);
    const filter = url.searchParams.get('filter');

    const students = await getStudents();
    let filteredStudents = students;

    if (filter === 'mine') {
        filteredStudents = students.filter(s => s.createdBy === sessionId);
    }
    // If user is admin (how do we know? - for now assuming admins see all, regular users see own if filtered)
    // The current logic was simple: if filter=mine, show owm. Otherwise show all (likely for admin).
    // Should probably verify role, but let's stick to existing logic structure but with DB.

    return new Response(JSON.stringify({
        success: true,
        students: filteredStudents
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
}

export const PUT: APIRoute = async ({ request, cookies }) => {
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
        const body = await request.json();
        const { id, ...updates } = body;

        if (!id) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Student ID is required'
            }), { status: 400 });
        }

        // Check for unique NISN if it's being updated
        if (updates.nisn) {
            const allStudents = await getStudents();
            // Find duplicate NISN excluding *this* student
            const duplicateNisn = allStudents.find(s => s.nisn === updates.nisn && s.id !== id);

            if (duplicateNisn) {
                return new Response(JSON.stringify({
                    success: false,
                    message: `NISN sudah terdaftar atas nama siswa ${duplicateNisn.fullName}`
                }), { status: 400 });
            }
        }

        const updatedStudent = await updateStudent(id, {
            ...updates,
            updatedAt: new Date().toISOString()
        });

        if (!updatedStudent) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Student not found'
            }), { status: 404 });
        }

        return new Response(JSON.stringify({
            success: true,
            message: 'Student updated successfully',
            student: updatedStudent
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (e) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Invalid request'
        }), { status: 400 });
    }
};
