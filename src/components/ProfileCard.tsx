import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditProfileDialog } from "./EditProfileDialog"

interface UserData {
    name: string;
    username: string;
    email?: string;
}

export default function ProfileCard() {
    const [userData, setUserData] = useState<UserData>({
        name: 'Loading...',
        username: 'loading',
        email: 'loading@example.com'
    });

    const fetchUserData = () => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.authenticated && data.user) {
                    setUserData({
                        name: data.user.name || 'User',
                        username: data.user.username || 'user',
                        email: data.user.email || 'user@example.com'
                    });
                }
            })
            .catch(err => console.error('Failed to fetch user data:', err));
    };

    useEffect(() => {
        fetchUserData();
    }, []);

    return (
        <Card className="mb-8 bg-white dark:bg-[#1a2632] border-slate-200 dark:border-slate-700 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-bold text-slate-900 dark:text-white">Profil Pengguna</CardTitle>
                <EditProfileDialog userData={userData as any} onUpdate={fetchUserData} />
            </CardHeader>
            <CardContent>
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full size-16 border-2 border-slate-200 dark:border-slate-700"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBrd9jysSxegFc94Ryuk-Q_1uhJuSFMGWG-B55bP1K6KbLwA5jCpCq1B8x5tJRJBMD0RqN5Y1tiQ7Nx9xYS1tK4vp0bq8Kdwa_HDHf90SFG0J6GN9VR90HaYajFuAYPORQFOR4gg12i4BMS56x5dIWT_2gJEVqeUbuc8F_UMCPDg6SHUMka8N35SenyhwN4pD5C14Qz4p5GVLuFQLlzWgbUyFWE5IB2EHj0iu4CWkmrkO2Ad0Ouzw7OXemUUq21PdkdSCTMDBI-2dzv")' }}>
                        </div>
                        <div className="flex flex-col">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{userData.name}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">@{userData.username}</p>
                        </div>
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-white">{userData.email}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Username</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-white">{userData.username}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</span>
                            <div className="flex items-center gap-1">
                                <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                                <span className="text-sm font-medium text-green-600 dark:text-green-400">Aktif</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Role</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-white">Parent/Guardian</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
