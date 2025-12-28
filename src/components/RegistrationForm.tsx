import { useState } from 'react';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import SocialLoginButtons from "./SocialLoginButtons"

export default function RegistrationForm() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Validation states
    const [emailValid, setEmailValid] = useState<boolean | null>(null);
    const [usernameValid, setUsernameValid] = useState<boolean | null>(null);
    const [passwordStrength, setPasswordStrength] = useState('');

    // Client-side validators
    const validateEmail = (email: string) => {
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const disposableDomains = ['tempmail.com', 'guerrillamail.com', 'mailinator.com', '10minutemail.com'];
        const domain = email.split('@')[1]?.toLowerCase();
        const isValid = emailRegex.test(email) && !disposableDomains.includes(domain);
        setEmailValid(email.length > 0 ? isValid : null);
    };

    const validateUsername = (username: string) => {
        const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
        const isValid = usernameRegex.test(username);
        setUsernameValid(username.length > 0 ? isValid : null);
    };

    const checkPassword = (password: string) => {
        if (password.length < 8) {
            setPasswordStrength('weak');
        } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
            setPasswordStrength('medium');
        } else {
            setPasswordStrength('strong');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!agreeTerms) {
            setError('Please agree to the Terms of Service and Privacy Policy');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName,
                    email,
                    username,
                    password,
                    confirmPassword
                })
            });

            const data = await response.json();

            if (data.success) {
                // Redirect to dashboard after successful registration
                window.location.href = '/dashboard';
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex w-full lg:w-1/2 flex-col bg-surface-light dark:bg-background-dark overflow-y-auto">
            {/* Mobile Header Logo */}
            <div className="lg:hidden flex items-center justify-between p-6 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">school</span>
                    <span className="font-bold text-lg text-text-main-light dark:text-text-main-dark">EduPortal</span>
                </div>
                <a className="text-sm font-semibold text-primary" href="/login">Log In</a>
            </div>
            <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 md:px-20 xl:px-24">
                <div className="w-full max-w-[480px] mx-auto space-y-8">
                    {/* Header Text */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight text-text-main-light dark:text-text-main-dark">Create your account</h1>
                        <p className="text-text-sub-light dark:text-text-sub-dark text-base">Join the parent portal to manage your child's enrollment.</p>
                    </div>

                    <SocialLoginButtons />

                    {/* Divider */}
                    <div className="relative flex py-1 items-center">
                        <div className="flex-grow border-t border-border-light dark:border-border-dark"></div>
                        <span className="flex-shrink-0 mx-4 text-text-sub-light dark:text-text-sub-dark text-sm font-medium">Or continue with email</span>
                        <div className="flex-grow border-t border-border-light dark:border-border-dark"></div>
                    </div>

                    {/* Form Inputs */}
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Error Message */}
                        {error && (
                            <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3">
                                <p className="text-sm text-red-800 dark:text-red-200 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px]">error</span>
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Full Name Input */}
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input
                                id="fullName"
                                placeholder="John Doe"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email address</Label>
                            <Input
                                id="email"
                                placeholder="parent@example.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        {/* Username Input */}
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                                id="username"
                                placeholder="johndoe"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    placeholder="••••••••"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                                <button
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-sub-light dark:text-text-sub-dark hover:text-text-main-light dark:hover:text-text-main-dark"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPassword ? 'visibility' : 'visibility_off'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password Input */}
                        <div className="space-y-2">
                            <Label htmlFor="confirm-password">Confirm Password</Label>
                            <div className="relative">
                                <Input
                                    id="confirm-password"
                                    placeholder="••••••••"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                                <button
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-sub-light dark:text-text-sub-dark hover:text-text-main-light dark:hover:text-text-main-dark"
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showConfirmPassword ? 'visibility' : 'visibility_off'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-start space-x-3 pt-2">
                            <Checkbox
                                id="terms"
                                checked={agreeTerms}
                                onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                                disabled={loading}
                            />
                            <div className="text-sm">
                                <Label className="font-medium text-text-main-light dark:text-text-main-dark leading-normal" htmlFor="terms">
                                    I agree to the <a className="text-primary hover:underline" href="#">Terms of Service</a> and <a className="text-primary hover:underline" href="#">Privacy Policy</a>.
                                </Label>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <Button
                            className="w-full h-12 text-base font-bold tracking-[0.015em] shadow-sm"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                    </form>

                    {/* Footer Link */}
                    <div className="text-center text-sm">
                        <span className="text-text-sub-light dark:text-text-sub-dark">Already have an account?</span>
                        <a className="font-bold text-primary hover:text-primary-hover ml-1 transition-colors" href="/login">Log In</a>
                    </div>
                </div>
            </div>

            {/* Bottom Legal/Help (Optional) */}
            <div className="hidden lg:flex justify-center pb-6 text-xs text-text-sub-light dark:text-text-sub-dark space-x-6">
                <a className="hover:text-text-main-light dark:hover:text-text-main-dark transition-colors" href="#">Help Center</a>
                <a className="hover:text-text-main-light dark:hover:text-text-main-dark transition-colors" href="#">Terms of Use</a>
                <a className="hover:text-text-main-light dark:hover:text-text-main-dark transition-colors" href="#">Privacy Policy</a>
            </div>
        </div>
    )
}
