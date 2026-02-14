"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---
export type UserRole = 'elderly' | 'caregiver' | null;

export interface User {
    username: string;
    role: UserRole;
    name: string;
}

export interface CheckIn {
    id: string;
    date: string;
    medicineTaken: boolean;
    feeling: 'Good' | 'Okay' | 'Bad';
    notes: string;
    timestamp: number;
}

export interface HealthRecord {
    id: string;
    date: string;
    bp: string; // e.g. "120/80"
    sugar: number;
    heartRate: number;
    weight: number;
    timestamp: number;
}

export interface Alert {
    id: string;
    timestamp: number;
    status: 'Pending' | 'Resolved';
    message: string;
}

export interface ToastMessage {
    id: string;
    message: string;
    type: 'success' | 'error' | 'info';
}

interface AppContextType {
    user: User | null;
    login: (username: string, role: UserRole) => void;
    logout: () => void;

    checkIns: CheckIn[];
    addCheckIn: (checkIn: Omit<CheckIn, 'id' | 'timestamp'>) => void;

    healthRecords: HealthRecord[];
    addHealthRecord: (record: Omit<HealthRecord, 'id' | 'timestamp'>) => void;

    alerts: Alert[];
    triggerEmergency: () => void;
    resolveAlert: (id: string) => void;

    toasts: ToastMessage[];
    showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
    removeToast: (id: string) => void;
}

// --- Context ---
const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper to generate mock data
const generateMockData = () => {
    const checkIns: CheckIn[] = [];
    const healthRecords: HealthRecord[] = [];
    const alerts: Alert[] = [];

    const today = new Date();

    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const timestamp = date.getTime();

        // 80% chance of good feeling, 15% okay, 5% bad
        const feelingRand = Math.random();
        const feeling = feelingRand > 0.2 ? 'Good' : feelingRand > 0.05 ? 'Okay' : 'Bad';

        checkIns.push({
            id: `chk-${i}`,
            date: dateStr,
            medicineTaken: Math.random() > 0.1, // 90% adherence
            feeling,
            notes: feeling === 'Bad' ? 'Not feeling well today.' : 'Had a nice walk.',
            timestamp
        });

        // Health data every day
        const sugar = Math.floor(90 + Math.random() * 40); // 90 - 130
        const weight = 70 + (Math.random() * 2 - 1); // Fluctuates around 70
        const sys = Math.floor(110 + Math.random() * 20);
        const dia = Math.floor(70 + Math.random() * 15);

        healthRecords.push({
            id: `hlth-${i}`,
            date: dateStr,
            bp: `${sys}/${dia}`,
            sugar,
            heartRate: Math.floor(65 + Math.random() * 15),
            weight: Number(weight.toFixed(1)),
            timestamp
        });

        // Random alerts
        if (Math.random() < 0.05) {
            alerts.push({
                id: `alt-${i}`,
                timestamp: timestamp + 3600000 * 12, // mid day
                status: 'Resolved',
                message: 'Emergency Button Pressed!'
            });
        }
    }

    // Urgent pending alert for demo
    alerts.push({
        id: 'urgent-demo',
        timestamp: Date.now() - 1000 * 60 * 30, // 30 mins ago
        status: 'Pending',
        message: 'Missed Medicine Check-in Alert'
    });

    return { checkIns, healthRecords, alerts };
};

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    // Initialize with robust mock data
    const mocks = generateMockData();
    const [checkIns, setCheckIns] = useState<CheckIn[]>(mocks.checkIns);
    const [healthRecords, setHealthRecords] = useState<HealthRecord[]>(mocks.healthRecords);
    const [alerts, setAlerts] = useState<Alert[]>(mocks.alerts);

    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const login = (username: string, role: UserRole) => {
        setUser({ username, role, name: username === 'user' ? 'Grandpa Joe' : 'Nurse Sarah' });
        showToast(`Welcome back, ${username === 'user' ? 'Grandpa Joe' : 'Sarah'}!`, 'success');
    };

    const logout = () => {
        setUser(null);
        showToast('Logged out successfully', 'info');
    };

    const addCheckIn = (data: Omit<CheckIn, 'id' | 'timestamp'>) => {
        const newCheckIn: CheckIn = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
        };
        setCheckIns(prev => [newCheckIn, ...prev]);
        showToast('Daily check-in submitted!', 'success');
    };

    const addHealthRecord = (data: Omit<HealthRecord, 'id' | 'timestamp'>) => {
        const newRecord: HealthRecord = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
        };
        setHealthRecords(prev => [newRecord, ...prev]);
        showToast('Health record saved', 'success');
    };

    const triggerEmergency = () => {
        const newAlert: Alert = {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
            status: 'Pending',
            message: 'Emergency Button Pressed!',
        };
        setAlerts(prev => [newAlert, ...prev]);
        showToast('Emergency Alert Sent!', 'error');
    };

    const resolveAlert = (id: string) => {
        setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'Resolved' } : a));
        showToast('Alert marked as resolved', 'success');
    };

    const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), 3000);
    };

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <AppContext.Provider value={{
            user, login, logout,
            checkIns, addCheckIn,
            healthRecords, addHealthRecord,
            alerts, triggerEmergency, resolveAlert,
            toasts, showToast, removeToast
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
