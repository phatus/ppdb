import type { APIRoute } from 'astro';
import { getUsers, saveUser, findUserByUsername } from '../../../lib/db';
import { isValidEmail, isValidUsername, checkPasswordStrength, checkRateLimit } from '../../../lib/validation';

export const POST: APIRoute = async ({ request, cookies, clientAddress }) => {
    try {
        const data = await request.json();
        const { fullName, email, username, password, confirmPassword } = data;

        // Rate limiting - max 3 attempts per hour per IP
        const clientIP = clientAddress || 'unknown';
        if (!checkRateLimit(clientIP)) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Too many registration attempts. Please try again later.'
            }), {
                status: 429,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Validation: All fields required
        if (!fullName || !email || !username || !password || !confirmPassword) {
            return new Response(JSON.stringify({
                success: false,
                message: 'All fields are required'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Validate full name (at least 2 words)
        const nameParts = fullName.trim().split(' ').filter((part: string) => part.length > 0);
        if (nameParts.length < 2) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Please enter your full name (first and last name)'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Validate email format and check disposable domains
        if (!isValidEmail(email)) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Invalid email address or disposable email not allowed'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if email already exists
        const allUsers = await getUsers();
        const existingEmail = allUsers.find(u => u.email === email);
        if (existingEmail) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Email address already registered'
            }), {
                status: 409,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Validate username format
        if (!isValidUsername(username)) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Username must be 3-20 characters (letters, numbers, underscore only)'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check if username already exists
        const existingUser = await findUserByUsername(username);
        if (existingUser) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Username already taken'
            }), {
                status: 409,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Validate passwords match
        if (password !== confirmPassword) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Passwords do not match'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Check password strength
        const passwordCheck = checkPasswordStrength(password);
        if (!passwordCheck.isStrong) {
            return new Response(JSON.stringify({
                success: false,
                message: passwordCheck.message
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            username,
            password, // In production: hash with bcrypt
            role: 'user' as const,
            name: fullName,
            email
        };

        await saveUser(newUser);

        // Auto-login after registration
        cookies.set('sessionId', newUser.id, {
            path: '/',
            httpOnly: true,
            secure: import.meta.env.PROD,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 // 24 hours
        });

        cookies.set('userRole', newUser.role, {
            path: '/',
            httpOnly: true,
            secure: import.meta.env.PROD,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24
        });

        return new Response(JSON.stringify({
            success: true,
            message: 'Registration successful',
            user: {
                id: newUser.id,
                username: newUser.username,
                name: newUser.name,
                role: newUser.role
            }
        }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Registration error:', error);
        return new Response(JSON.stringify({
            success: false,
            message: 'Server error'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
};
