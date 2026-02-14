"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { ElderlyDashboard } from '@/components/dashboard/ElderlyDashboard';
import { CaregiverDashboard } from '@/components/dashboard/CaregiverDashboard';

export default function DashboardPage() { // Changed to default export
    const { user } = useApp();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push('/login');
        }
    }, [user, router]);

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-pulse text-emerald-600 font-bold text-xl">Loading Dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
            {user.role === 'elderly' ? <ElderlyDashboard /> : <CaregiverDashboard />}
        </div>
    );
}
