"use client";

import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { Input } from '../ui/Input';

export function ElderlyDashboard() {
    const { user, checkIns, addCheckIn, addHealthRecord, triggerEmergency } = useApp();

    // Check-in State
    const [medicine, setMedicine] = useState(false);
    const [feeling, setFeeling] = useState<'Good' | 'Okay' | 'Bad'>('Good');
    const [notes, setNotes] = useState('');
    const [submittedToday, setSubmittedToday] = useState(false);

    // Health State
    const [bp, setBp] = useState('');
    const [sugar, setSugar] = useState('');
    const [weight, setWeight] = useState('');

    // Dynamic Greeting & Weather
    const [greeting, setGreeting] = useState('');
    const [time, setTime] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 18) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');

        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const todayStr = new Date().toISOString().split('T')[0];
    const hasCheckedIn = checkIns.some(c => c.date === todayStr);

    const handleCheckIn = (e: React.FormEvent) => {
        e.preventDefault();
        addCheckIn({
            date: todayStr,
            medicineTaken: medicine,
            feeling,
            notes
        });
        setSubmittedToday(true);
    };

    const handleHealthSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addHealthRecord({
            date: todayStr,
            bp,
            sugar: Number(sugar),
            heartRate: 72, // Mock or add input
            weight: Number(weight)
        });
        setBp('');
        setSugar('');
        setWeight('');
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up pb-20">
            {/* Header Widget Section */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Welcome Card */}
                <div className="md:col-span-2 bg-gradient-to-r from-emerald-600 to-teal-500 text-white p-8 rounded-3xl shadow-xl shadow-emerald-500/20 flex justify-between items-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h1 className="text-4xl font-bold mb-2 tracking-tight">{greeting}, {user?.name}!</h1>
                        <p className="opacity-90 text-lg">Hope you have a wonderful day today.</p>
                        <div className="mt-6 flex gap-3 text-sm font-medium bg-white/20 backdrop-blur-md rounded-full px-4 py-2 w-fit">
                            <span>📅 {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                        </div>
                    </div>
                    {/* Abstract Shapes */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <div className="text-6xl animate-pulse-slow relative z-10 drop-shadow-lg">🌤️</div>
                </div>

                {/* Weather / Time Widget */}
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col justify-center items-center text-center">
                    <div className="text-5xl font-bold text-gray-800 mb-2 font-mono">{time}</div>
                    <div className="text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full text-sm mb-4">Minneapolis, MN</div>
                    <div className="flex items-center gap-4 text-gray-500">
                        <div className="flex flex-col">
                            <span className="font-bold text-xl text-gray-900">72°F</span>
                            <span className="text-xs">Sunny</span>
                        </div>
                        <div className="w-px h-8 bg-gray-200"></div>
                        <div className="flex flex-col">
                            <span className="font-bold text-xl text-gray-900">45%</span>
                            <span className="text-xs">Humidity</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quote of the day - Adds a nice touch */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center text-indigo-800 italic relative">
                <span className="absolute top-2 left-4 text-4xl text-indigo-200 font-serif">"</span>
                Health is not just about what you're eating. It's also about what you're thinking and saying.
                <span className="absolute bottom-2 right-4 text-4xl text-indigo-200 font-serif">"</span>
            </div>

            {/* Emergency Button - Prominent */}
            <div className="flex justify-center my-4 group">
                <Button
                    variant="danger"
                    onClick={() => {
                        if (confirm("Are you sure you want to send an emergency alert?")) {
                            triggerEmergency();
                            // Toast is handled in context
                        }
                    }}
                    className="w-full max-w-md py-8 text-2xl font-bold rounded-2xl shadow-red-500/30 hover:shadow-red-600/50 scale-100 hover:scale-105 transition-all flex flex-col items-center gap-2 relative overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-3">🚨 PRESS FOR EMERGENCY 🚨</span>
                    <span className="text-sm font-normal text-red-100 relative z-10">Only use in case of urgent help</span>
                    {/* Pulse Effect bg */}
                    <div className="absolute inset-0 bg-red-600 blur-xl opacity-0 group-hover:opacity-40 transition-opacity animate-pulse"></div>
                </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Daily Check-In */}
                <Card title="Daily Check-In" className="h-full border-t-8 border-t-emerald-500">
                    {hasCheckedIn || submittedToday ? (
                        <div className="text-center py-16">
                            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-6xl animate-bounce">✅</div>
                            <h3 className="text-3xl font-bold text-emerald-600 mb-2">You're All Set!</h3>
                            <p className="text-gray-500 text-lg">Check-in submitted for today.</p>
                            <Button variant="secondary" className="mt-8" onClick={() => setSubmittedToday(false)}>Update Entry</Button>
                        </div>
                    ) : (
                        <form onSubmit={handleCheckIn} className="space-y-8">
                            <div>
                                <label className="block text-lg font-bold text-gray-700 mb-4">How are you feeling today?</label>
                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { val: 'Good', emoji: '😊', color: 'hover:bg-emerald-50 hover:border-emerald-500', active: 'bg-emerald-100 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500 ring-offset-2' },
                                        { val: 'Okay', emoji: '😐', color: 'hover:bg-yellow-50 hover:border-yellow-500', active: 'bg-yellow-100 border-yellow-500 text-yellow-800 ring-2 ring-yellow-500 ring-offset-2' },
                                        { val: 'Bad', emoji: '😞', color: 'hover:bg-red-50 hover:border-red-500', active: 'bg-red-100 border-red-500 text-red-800 ring-2 ring-red-500 ring-offset-2' }
                                    ].map((status) => (
                                        <button
                                            key={status.val}
                                            type="button"
                                            onClick={() => setFeeling(status.val as any)}
                                            className={`py-6 rounded-2xl border-2 font-bold text-lg transition-all flex flex-col items-center gap-3 ${feeling === status.val
                                                ? status.active
                                                : `border-gray-200 text-gray-500 ${status.color}`
                                                }`}
                                        >
                                            <span className="text-4xl filter drop-shadow-sm">{status.emoji}</span> {status.val}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100 transition-colors hover:bg-blue-50 cursor-pointer" onClick={() => setMedicine(!medicine)}>
                                <div className="flex items-center gap-4">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border-2 transition-all ${medicine ? 'bg-blue-500 border-blue-500 text-white' : 'border-blue-300 bg-white'}`}>
                                        {medicine && '✓'}
                                    </div>
                                    <div>
                                        <span className="text-xl font-bold text-gray-800 block">I took my medicine</span>
                                        <span className="text-sm text-gray-500">Morning and Afternoon doses</span>
                                    </div>
                                </div>
                            </div>

                            <Input
                                label="Notes (Optional)"
                                placeholder="E.g. I had a headache in the morning..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="bg-gray-50"
                            />

                            <Button type="submit" className="w-full py-4 text-xl shadow-lg shadow-emerald-200">
                                Submit Daily Update
                            </Button>
                        </form>
                    )}
                </Card>

                {/* Health Tracker */}
                <Card title="Quick Health Log" className="h-full border-t-8 border-t-blue-500">
                    <form onSubmit={handleHealthSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <Input
                                    label="Blood Pressure (SYS/DIA)"
                                    placeholder="e.g. 120/80"
                                    value={bp}
                                    onChange={(e) => setBp(e.target.value)}
                                    className="text-lg"
                                />
                            </div>
                            <Input
                                label="Sugar (mg/dL)"
                                type="number"
                                placeholder="e.g. 95"
                                value={sugar}
                                onChange={(e) => setSugar(e.target.value)}
                                className="text-lg"
                            />
                            <Input
                                label="Weight (kg)"
                                type="number"
                                placeholder="e.g. 70"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                className="text-lg"
                            />
                        </div>

                        <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-500 border border-gray-200">
                            <p>💡 Tip: Measure your BP after sitting calmly for 5 minutes.</p>
                        </div>

                        <Button variant="secondary" type="submit" className="w-full py-4 font-bold text-gray-700 bg-gray-100 hover:bg-gray-200">
                            Save Vitals
                        </Button>
                    </form>
                </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Reminders - New Section */}
                <Card title="Medicine & Reminders" className="h-full border-l-4 border-l-purple-500">
                    <div className="space-y-4">
                        {[
                            { time: '08:00 AM', label: 'Morning Medicine', taken: true },
                            { time: '01:00 PM', label: 'Lunch', taken: true },
                            { time: '08:00 PM', label: 'Evening Medicine', taken: false },
                        ].map((reminder, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-4 rounded-xl border ${reminder.taken ? 'bg-purple-50 border-purple-200 opacity-60' : 'bg-white border-purple-200 shadow-sm'}`}>
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-lg ${reminder.taken ? 'bg-purple-100 text-purple-400' : 'bg-purple-100 text-purple-700'}`}>Target</div>
                                    <div>
                                        <div className={`text-lg font-bold ${reminder.taken ? 'text-purple-400' : 'text-purple-900'}`}>{reminder.time}</div>
                                        <div className={`font-medium ${reminder.taken ? 'text-gray-400 line-through' : 'text-gray-600'}`}>{reminder.label}</div>
                                    </div>
                                </div>
                                {reminder.taken ? (
                                    <span className="text-purple-500 font-bold bg-purple-100 px-3 py-1 rounded-full text-sm">Done</span>
                                ) : (
                                    <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-purple-500/30 hover:bg-purple-700 transition-colors">Mark Done</button>
                                )}
                            </div>
                        ))}
                        <Button variant="secondary" className="w-full mt-4 text-purple-600 border-purple-200 hover:bg-purple-50">
                            + Set New Reminder
                        </Button>
                    </div>
                </Card>

                {/* Recent History */}
                <Card title="Your Recent Activity" className="h-full">
                    <div className="space-y-4">
                        {checkIns.slice(0, 3).map((checkIn) => (
                            <div key={checkIn.id} className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-gray-50 border border-gray-100 hover:border-gray-200 transition-all shadow-sm">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${checkIn.feeling === 'Good' ? 'bg-emerald-100 text-emerald-600' :
                                        checkIn.feeling === 'Okay' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                        {checkIn.feeling === 'Good' ? '😊' : checkIn.feeling === 'Okay' ? '😐' : '😞'}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{new Date(checkIn.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                                        <p className="text-sm text-gray-500 truncate max-w-[150px]">{checkIn.notes || 'No notes added'}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${checkIn.medicineTaken ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {checkIn.medicineTaken ? 'MEDS ✓' : 'MISSED ✕'}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {checkIns.length === 0 && <div className="text-center py-10 opacity-50">No recent activity found.</div>}
                    </div>
                </Card>
            </div>
        </div>
    );
}
