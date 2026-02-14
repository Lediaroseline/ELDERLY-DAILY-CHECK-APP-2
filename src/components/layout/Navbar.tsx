"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export function Navbar() {
    const { user, logout } = useApp();
    const router = useRouter();
    const pathname = usePathname();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6">
            <nav className="w-[95%] md:w-[90%] max-w-4xl rounded-full glass shadow-xl shadow-emerald-900/5 border border-white/50 py-3 px-6 md:px-8 bg-white/70 backdrop-blur-xl flex justify-between items-center transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-900/10">
                {/* Creative Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute inset-0 bg-emerald-100 rounded-full scale-75 group-hover:scale-100 transition-transform duration-500"></div>
                        <svg className="w-5 h-5 text-emerald-600 relative z-10 transform group-hover:rotate-12 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-teal-400 rounded-full border-2 border-white animate-pulse"></div>
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-lg font-bold text-gray-800 tracking-tight group-hover:text-emerald-700 transition-colors">ElderCare</span>
                        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold group-hover:text-emerald-500 transition-colors">Systems</span>
                    </div>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-1 md:gap-4">
                    {user ? (
                        <>
                            <div className="flex items-center bg-gray-100/50 rounded-full p-1 border border-white/50">
                                <Link href="/dashboard" className={`px-4 py-1.5 rounded-full transition-all duration-300 text-sm font-medium ${pathname === '/dashboard' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}>
                                    Dashboard
                                </Link>
                                {user.role === 'caregiver' && (
                                    <Link href="/reports" className={`px-4 py-1.5 rounded-full transition-all duration-300 text-sm font-medium ${pathname === '/reports' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}>
                                        Reports
                                    </Link>
                                )}
                            </div>

                            <div className="flex items-center gap-3 pl-4 border-l border-gray-200/50">
                                <div className="hidden lg:flex flex-col text-right">
                                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Hello,</span>
                                    <Link href="/profile" className="text-xs font-bold text-gray-700 hover:text-emerald-600 transition-colors truncate max-w-[80px]">
                                        {user.name}
                                    </Link>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all border border-transparent hover:border-red-100"
                                    title="Logout"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link href="/login" className="px-5 py-2 text-gray-600 hover:text-emerald-600 font-medium text-sm transition-colors rounded-full hover:bg-gray-50">
                                Sign In
                            </Link>
                            <Link
                                href="/login"
                                className="group relative px-6 py-2.5 rounded-full bg-emerald-600 text-white font-medium text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all overflow-hidden"
                            >
                                <span className="relative z-10">Get Started</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </Link>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
}
