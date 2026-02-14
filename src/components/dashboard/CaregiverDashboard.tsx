"use client";

import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useApp } from '@/context/AppContext';

export function CaregiverDashboard() {
    const { user, alerts, checkIns, healthRecords, resolveAlert } = useApp();
    const [filter, setFilter] = useState<'pending' | 'resolved'>('pending');

    const pendingAlerts = alerts.filter(a => a.status === 'Pending').length;
    const todayCheckIn = checkIns.some(c => c.date === new Date().toISOString().split('T')[0]);

    // Mock "Last update" timestamp calculation
    const lastUpdate = checkIns.length > 0 ? new Date(checkIns[0].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Never';

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in-up pb-20">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-4 border-b border-gray-100 pb-6 gap-4">
                <div>
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Caregiver Portal</div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Dashboard Overview</h1>
                </div>

                <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-full shadow-sm border border-gray-100">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg ${todayCheckIn ? 'bg-emerald-500 shadow-emerald-200' : 'bg-amber-500 shadow-amber-200'}`}>
                        GJ
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-400 uppercase">Monitoring</div>
                        <div className="font-bold text-gray-900">Grandpa Joe</div>
                    </div>
                    <div className="h-8 w-px bg-gray-200 mx-2"></div>
                    <div className="text-right">
                        <div className="text-xs font-bold text-gray-400 uppercase">Status</div>
                        <div className={`font-bold flex items-center gap-2 ${todayCheckIn ? 'text-emerald-600' : 'text-amber-600'}`}>
                            {todayCheckIn ? 'All Good' : 'Pending Check-in'}
                            <span className={`w-2 h-2 rounded-full ${todayCheckIn ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-white border border-red-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="text-6xl">🚨</span>
                    </div>
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">Emergency Alerts</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-4xl font-black text-gray-900">{pendingAlerts}</h3>
                            <span className="text-sm font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded-full">Active</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-2">Requires immediate attention</p>
                    </div>
                </Card>

                <Card className="bg-white border border-emerald-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="text-6xl">🍬</span>
                    </div>
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-2">Avg. Glucose</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-4xl font-black text-gray-900">
                                {healthRecords.length > 0
                                    ? Math.round(healthRecords.reduce((acc, curr) => acc + curr.sugar, 0) / healthRecords.length)
                                    : '-'}
                            </h3>
                            <span className="text-sm font-medium text-gray-500">mg/dL</span>
                        </div>
                        <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                            <span className="inline-block w-4 h-4 bg-emerald-100 rounded-full flex items-center justify-center">↑</span>
                            Stable levels this week
                        </p>
                    </div>
                </Card>

                <Card className="bg-white border border-blue-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="text-6xl">❤️</span>
                    </div>
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-2">Latest BP</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-4xl font-black text-gray-900">{healthRecords[0]?.bp || '-'}</h3>
                            <span className="text-sm font-medium text-gray-500">mmHg</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-2">Recorded at {lastUpdate}</p>
                    </div>
                </Card>

                <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg relative overflow-hidden border-none">
                    <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center py-2">
                        <div className="text-3xl mb-2">📞</div>
                        <div className="font-bold text-lg">Call Grandpa</div>
                        <button className="mt-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium transition-colors">
                            +1 (555) 012-3456
                        </button>
                    </div>
                </Card>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Urgent Alerts Feed */}
                <div className="lg:col-span-2 space-y-8">
                    <Card className="min-h-[300px] flex flex-col border border-red-100 shadow-sm">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                                    Alert Center
                                </h3>
                            </div>
                            <div className="flex bg-gray-100 p-1 rounded-lg">
                                {['pending', 'resolved'].map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFilter(f as any)}
                                        className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase transition-all ${filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                                            }`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 space-y-3">
                            {alerts.filter(a => filter === 'pending' ? a.status === 'Pending' : a.status === 'Resolved').map(alert => (
                                <div key={alert.id} className={`p-5 rounded-2xl border transition-all hover:shadow-md flex items-start gap-4 ${alert.status === 'Pending'
                                        ? 'bg-red-50/50 border-red-200'
                                        : 'bg-white border-gray-200 opacity-75'
                                    }`}>
                                    <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl ${alert.status === 'Pending' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                                        {alert.status === 'Pending' ? '🚨' : '✓'}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-gray-900 text-lg">{alert.message}</h4>
                                            <span className="text-xs font-mono text-gray-400 bg-white px-2 py-1 rounded border border-gray-100">
                                                {new Date(alert.timestamp).toLocaleTimeString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 mt-1">Alert ID: #{alert.id}</p>

                                        {alert.status === 'Pending' && (
                                            <div className="mt-4 flex gap-3">
                                                <Button onClick={() => resolveAlert(alert.id)} variant="primary" className="py-2 px-4 shadow-emerald-200 bg-emerald-600 hover:bg-emerald-700">
                                                    Mark Resolved
                                                </Button>
                                                <Button variant="secondary" className="py-2 px-4 bg-white hover:bg-gray-50 text-gray-600">
                                                    Call
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {alerts.filter(a => filter === 'pending' ? a.status === 'Pending' : a.status === 'Resolved').length === 0 && (
                                <div className="flex flex-col items-center justify-center h-48 text-gray-300 border-2 border-dashed border-gray-100 rounded-2xl">
                                    <span className="text-4xl mb-4 grayscale opacity-20">🛡️</span>
                                    <p className="font-medium">No {filter} alerts found.</p>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Quick Actions Grid for Caregivers */}
                    <div className="grid grid-cols-2 gap-4">
                        <button className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-200 transition-all text-left group">
                            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-3 group-hover:scale-110 transition-transform">💊</div>
                            <h4 className="font-bold text-gray-900">Update Meds</h4>
                            <p className="text-xs text-gray-500 mt-1">Change dosage or timing</p>
                        </button>
                        <button className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all text-left group">
                            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform">📅</div>
                            <h4 className="font-bold text-gray-900">Schedule Appt</h4>
                            <p className="text-xs text-gray-500 mt-1">Doctor visit reminders</p>
                        </button>
                    </div>
                </div>

                {/* Timeline Feed */}
                <Card title="Patient Timeline" className="h-full flex flex-col bg-gray-50/50">
                    <div className="relative pl-4 border-l-2 border-gray-200 flex-1 space-y-8 py-4">
                        {checkIns.map((item, idx) => (
                            <div key={idx} className="relative pl-6 group">
                                {/* Timeline Dot */}
                                <div className={`absolute -left-[25px] top-0 w-4 h-4 rounded-full border-2 border-white ring-2 ${item.feeling === 'Good' ? 'bg-emerald-500 ring-emerald-100' :
                                        item.feeling === 'Okay' ? 'bg-yellow-500 ring-yellow-100' : 'bg-red-500 ring-red-100'
                                    } group-hover:scale-125 transition-transform`}></div>

                                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-bold text-gray-400 uppercase">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        <span className="text-lg">{item.feeling === 'Good' ? '😊' : item.feeling === 'Okay' ? '😐' : '😞'}</span>
                                    </div>
                                    <p className="text-gray-900 font-medium text-sm leading-relaxed">
                                        {item.notes || <span className="text-gray-400 italic">No notes added...</span>}
                                    </p>

                                    {item.medicineTaken && (
                                        <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded uppercase tracking-wider">
                                            <span>💊</span> Meds Taken
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {checkIns.length === 0 && <div className="pl-6 text-gray-400 italic">No activity recorded today.</div>}
                    </div>
                </Card>

            </div>
        </div>
    );
}
