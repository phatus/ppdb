import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
    const { cookies, url, redirect } = context;

    // Protected routes
    const protectedRoutes = ['/dashboard', '/admin', '/student-registration'];
    const isProtectedRoute = protectedRoutes.some(route =>
        url.pathname === route || url.pathname.startsWith(route + '/')
    );

    // Check if trying to access protected route
    if (isProtectedRoute) {
        const sessionId = cookies.get('sessionId')?.value;
        const userRole = cookies.get('userRole')?.value;

        // If no session, redirect to login
        if (!sessionId || !userRole) {
            return redirect('/login');
        }

        // Check role-based access
        if (url.pathname.startsWith('/admin') && userRole !== 'admin') {
            // User trying to access admin area - redirect to user dashboard
            return redirect('/dashboard');
        }

        if (url.pathname.startsWith('/dashboard') && userRole === 'admin') {
            // Admin trying to access user dashboard - redirect to admin
            return redirect('/admin/overview');
        }
    }

    // If already logged in and trying to access login page, redirect to dashboard
    if (url.pathname === '/login') {
        const sessionId = cookies.get('sessionId')?.value;
        const userRole = cookies.get('userRole')?.value;

        if (sessionId && userRole) {
            const redirectUrl = userRole === 'admin' ? '/admin/overview' : '/dashboard';
            return redirect(redirectUrl);
        }
    }

    return next();
});
