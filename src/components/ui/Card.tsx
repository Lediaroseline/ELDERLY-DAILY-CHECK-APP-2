import React from 'react';

export function Card({ children, className, title }: { children: React.ReactNode, className?: string, title?: string }) {
    return (
        <div className={`bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-6 transition-all duration-300 hover:shadow-2xl ${className || ''}`}>
            {title && <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>}
            {children}
        </div>
    );
}
