import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export function Input({ label, className, ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-1 w-full">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">{label}</label>
            <input
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-300 text-gray-900 placeholder:text-gray-400 ${className || ''}`}
                {...props}
            />
        </div>
    );
}
