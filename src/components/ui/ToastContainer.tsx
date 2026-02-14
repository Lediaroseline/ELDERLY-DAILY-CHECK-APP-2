"use client";
import React from 'react';
import { useApp } from '@/context/AppContext';

export function ToastContainer() {
    const { toasts, removeToast } = useApp();

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    onClick={() => removeToast(toast.id)}
                    className={`px-4 py-3 rounded-lg shadow-lg border text-white font-medium cursor-pointer animate-fade-in-up transition-all ${toast.type === 'success' ? 'bg-emerald-600 border-emerald-500' :
                            toast.type === 'error' ? 'bg-red-600 border-red-500' :
                                'bg-gray-800 border-gray-700'
                        }`}
                >
                    {toast.type === 'success' && '✅ '}
                    {toast.type === 'error' && '🚨 '}
                    {toast.type === 'info' && 'ℹ️ '}
                    {toast.message}
                </div>
            ))}
        </div>
    );
}
