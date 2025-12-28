// Email validation helper
export function isValidEmail(email: string): boolean {
    // Strict email regex
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)) {
        return false;
    }

    // Check for common disposable email domains
    const disposableEmailDomains = [
        'tempmail.com', 'guerrillamail.com', 'mailinator.com',
        '10minutemail.com', 'throwaway.email', 'temp-mail.org',
        'fakeinbox.com', 'maildrop.cc', 'yopmail.com'
    ];

    const domain = email.split('@')[1].toLowerCase();
    if (disposableEmailDomains.includes(domain)) {
        return false;
    }

    return true;
}

// Username validation
export function isValidUsername(username: string): boolean {
    // 3-20 characters, alphanumeric and underscore only
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

// Password strength check
export function checkPasswordStrength(password: string): {
    isStrong: boolean;
    message: string;
} {
    if (password.length < 8) {
        return { isStrong: false, message: 'Password must be at least 8 characters' };
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
        return {
            isStrong: false,
            message: 'Password must contain uppercase, lowercase, and numbers'
        };
    }

    return { isStrong: true, message: 'Strong password' };
}

// Rate limiting store (in-memory for demo)
const registrationAttempts = new Map<string, number[]>();

export function checkRateLimit(identifier: string): boolean {
    const now = Date.now();
    const attempts = registrationAttempts.get(identifier) || [];

    // Remove attempts older than 1 hour
    const recentAttempts = attempts.filter(timestamp => now - timestamp < 3600000);

    // Max 3 registration attempts per hour per IP/identifier
    if (recentAttempts.length >= 3) {
        return false;
    }

    // Add current attempt
    recentAttempts.push(now);
    registrationAttempts.set(identifier, recentAttempts);

    return true;
}
