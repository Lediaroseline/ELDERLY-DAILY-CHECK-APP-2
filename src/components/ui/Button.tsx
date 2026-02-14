import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    message?: string;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
    const baseStyle = "px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform active:scale-95 shadow-md flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:shadow-emerald-500/30 hover:shadow-lg",
        secondary: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-lg",
        danger: "bg-gradient-to-r from-red-500 to-rose-600 text-white hover:shadow-rose-500/30 hover:shadow-lg animate-pulse",
        ghost: "bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900 shadow-none",
    };

    return (
        <button
            className={`${baseStyle} ${variants[variant]} ${className || ''}`}
            {...props}
        >
            {children}
        </button>
    );
}
