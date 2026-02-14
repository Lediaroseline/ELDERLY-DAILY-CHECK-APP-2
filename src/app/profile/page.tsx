"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

export default function ProfilePage() {
    const { user } = useApp();
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: 'user@example.com',
        phone: '+1 (555) 012-3456',
        address: '123 Caring Lane, Elderly City, EC 99001'
    });

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <p className="text-gray-500 mb-4">Please log in to view your profile.</p>
                <Link href="/login"><Button>Log In</Button></Link>
            </div>
        );
    }

    const handleSave = () => {
        // In a real app, save to backend
        setEditing(false);
        alert('Profile Updated Successfully!');
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in-up">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    ← Back
                </Link>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
                    My Profile settings
                </h1>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Sidebar / Photo */}
                <Card className="col-span-1 flex flex-col items-center text-center p-8 bg-gradient-to-b from-white to-gray-50 border-emerald-100">
                    <div className="relative group mb-4">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg shadow-emerald-100">
                            <div className="w-full h-full bg-emerald-100 flex items-center justify-center text-5xl font-bold text-emerald-600">
                                {user.name.charAt(0)}
                            </div>
                        </div>
                        <button className="absolute bottom-0 right-0 p-2 bg-emerald-500 rounded-full text-white hover:bg-emerald-600 shadow-md transition-colors opacity-0 group-hover:opacity-100">
                            ✏️
                        </button>
                    </div>

                    <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                    <p className="text-sm text-gray-500 mb-6 uppercase tracking-wider">{user.role}</p>

                    <div className="w-full space-y-2">
                        <Button variant="secondary" className="w-full justify-start gap-3">
                            🔒 Security Settings
                        </Button>
                        <Button variant="secondary" className="w-full justify-start gap-3">
                            🔔 Notification Prefs
                        </Button>
                        <Button variant="secondary" className="w-full justify-start gap-3 text-red-500 hover:text-red-600">
                            🗑️ Delete Account
                        </Button>
                    </div>
                </Card>

                {/* Main Form */}
                <Card className="col-span-1 md:col-span-2 p-8">
                    <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                        <h3 className="text-lg font-bold text-gray-900">Personal Information</h3>
                        {!editing ? (
                            <Button onClick={() => setEditing(true)} variant="secondary" className="px-4 py-1.5 text-sm">
                                Edit Profile
                            </Button>
                        ) : (
                            <div className="flex gap-2">
                                <Button onClick={() => setEditing(false)} variant="ghost" className="px-4 py-1.5 text-sm">Cancel</Button>
                                <Button onClick={handleSave} variant="primary" className="px-4 py-1.5 text-sm bg-emerald-600">Save Changes</Button>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="Full Name"
                                value={formData.name}
                                disabled={!editing}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className={!editing ? 'bg-gray-50 border-transparent' : ''}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                value={formData.email}
                                disabled={!editing}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className={!editing ? 'bg-gray-50 border-transparent' : ''}
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="Phone Number"
                                type="tel"
                                value={formData.phone}
                                disabled={!editing}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className={!editing ? 'bg-gray-50 border-transparent' : ''}
                            />
                            <Input
                                label="Emergency Contact"
                                placeholder="Same as Phone"
                                disabled={!editing}
                                className={!editing ? 'bg-gray-50 border-transparent' : ''}
                            />
                        </div>

                        <Input
                            label="Home Address"
                            value={formData.address}
                            disabled={!editing}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            className={!editing ? 'bg-gray-50 border-transparent' : ''}
                        />
                    </div>

                    {editing && (
                        <div className="mt-8 p-4 bg-yellow-50 text-yellow-800 rounded-lg text-sm border border-yellow-200 flex gap-2">
                            <span>⚠️</span>
                            <p>Changes will be reflected across both the Elderly and Caregiver dashboards immediately.</p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
