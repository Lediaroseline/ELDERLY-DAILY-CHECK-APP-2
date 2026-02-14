"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useApp();
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (username === 'user' && password === 'user123') {
            login(username, 'elderly');
            router.push('/dashboard');
        } else if (username === 'caregiver' && password === 'admin123') {
            login(username, 'caregiver');
            router.push('/dashboard');
        } else {
            setError('Invalid credentials. Try "user" / "user123" or "caregiver" / "admin123"');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-indigo-50 p-4">
            <Card className="w-full max-w-md p-8 shadow-2xl border-white/50 bg-white/60 backdrop-blur-xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 mb-2">Welcome Back</h1>
                    <p className="text-gray-500">Sign in to continue to ElderCare</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <Input
                        label="Username"
                        placeholder="e.g. user"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center gap-2">
                            <span className="text-lg">⚠️</span> {error}
                        </div>
                    )}

                    <Button type="submit" variant="primary" className="w-full py-4 text-lg shadow-emerald-500/20">
                        Sign In
                    </Button>

                    <div className="mt-6 text-center text-sm text-gray-400">
                        <p>Demo Credentials:</p>
                        <p className="font-mono mt-1">user / user123 (Elderly)</p>
                        <p className="font-mono">caregiver / admin123 (Caregiver)</p>
                    </div>
                </form>
            </Card>
        </div>
    );
}
