import type { APIRoute } from 'astro';
import { deleteStudent, findStudentById, findUserById } from '../../../lib/db';

export const DELETE: APIRoute = async ({ params, cookies }) => {
    const sessionId = cookies.get('sessionId')?.value;
    const { id } = params;

    if (!sessionId) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Unauthorized'
        }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    if (!id) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Student ID is required'
        }), { status: 400 });
    }

    try {
        const user = await findUserById(sessionId);
        const student = await findStudentById(id);

        if (!student) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Student not found'
            }), { status: 404 });
        }

        // Authorization Logic
        // 1. Admin can delete anyone
        // 2. User can only delete if they created it AND it's not verified yet

        // We assume sessionId is the user ID if 'user' object is found, otherwise treating sessionId as the role checker is risky.
        // Based on previous code, sessionId seems to be the user ID. 

        let canDelete = false;

        if (user && user.role === 'admin') {
            canDelete = true;
        } else if (student.createdBy === sessionId) {
            // Check status to prevent deleting verified data
            if (student.status === 'terverifikasi') {
                return new Response(JSON.stringify({
                    success: false,
                    message: 'Cannot delete verified student data'
                }), { status: 403 });
            }
            canDelete = true;
        }

        if (!canDelete) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Forbidden'
            }), { status: 403 });
        }

        await deleteStudent(id);

        return new Response(JSON.stringify({
            success: true,
            message: 'Student deleted successfully'
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Delete error:', error);
        return new Response(JSON.stringify({
            success: false,
            message: 'Server Error'
        }), { status: 500 });
    }
};
