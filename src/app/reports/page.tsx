"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function ReportsPage() {
    const { checkIns, healthRecords } = useApp();
    const [dateFilter, setDateFilter] = useState('');

    const filteredCheckIns = dateFilter
        ? checkIns.filter(c => c.date === dateFilter)
        : checkIns;

    // For charts, we want last 14 days sorted chronologically
    const chartData = [...healthRecords]
        .sort((a, b) => a.timestamp - b.timestamp)
        .slice(-14);

    // Calculate Averages
    const avgSugar = chartData.length > 0
        ? Math.round(chartData.reduce((acc, curr) => acc + curr.sugar, 0) / chartData.length)
        : 0;

    const avgWeight = chartData.length > 0
        ? (chartData.reduce((acc, curr) => acc + curr.weight, 0) / chartData.length).toFixed(1)
        : 0;

    const adherence = Math.round((checkIns.filter(c => c.medicineTaken).length / checkIns.length) * 100) || 0;


    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in-up px-4 py-8 pb-20">

            {/* Header & Filter */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
                <div>
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Analytics</div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Health Reports</h1>
                    <p className="text-gray-500 mt-2">Comprehensive view of vital trends and daily adherence.</p>
                </div>
                <div className="mt-6 md:mt-0 flex items-center gap-3 bg-gray-50 p-2 rounded-xl border border-gray-200">
                    <Input
                        label="Filter History"
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="bg-white border-none shadow-none focus:ring-0"
                    />
                    {dateFilter && (
                        <Button onClick={() => setDateFilter('')} variant="ghost" className="text-red-500 hover:bg-red-50 h-full">
                            ✕
                        </Button>
                    )}
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-200 transform hover:-translate-y-1 transition-transform">
                    <div className="text-emerald-100 font-bold uppercase text-xs tracking-wider mb-2">Avg. Glucose (14 Days)</div>
                    <div className="text-5xl font-black mb-1">{avgSugar}</div>
                    <div className="text-emerald-100 text-sm">mg/dL • Normal Range</div>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-gray-400 font-bold uppercase text-xs tracking-wider mb-2">Medication Adherence</div>
                    <div className="text-5xl font-black text-gray-900 mb-1">{adherence}%</div>
                    <div className="text-green-600 text-sm font-bold">Excellent Consistency</div>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-gray-400 font-bold uppercase text-xs tracking-wider mb-2">Avg. Weight</div>
                    <div className="text-5xl font-black text-gray-900 mb-1">{avgWeight}</div>
                    <div className="text-gray-400 text-sm">kg • Stable</div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Glucose Chart */}
                <Card title="Glucose Trends (Last 14 Days)" className="h-[450px] p-6">
                    <div className="h-full flex items-end justify-between gap-2 pt-8 pb-4">
                        {chartData.map((record, idx) => (
                            <div key={idx} className="flex flex-col justify-end items-center flex-1 h-full group relative">
                                {/* Tooltip */}
                                <div className="absolute -top-12 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                                    {record.sugar} mg/dL <br /> {new Date(record.timestamp).toLocaleDateString()}
                                </div>
                                {/* Bar */}
                                <div
                                    className={`w-full max-w-[30px] rounded-t-lg transition-all duration-500 relative ${record.sugar > 140 ? 'bg-red-400' :
                                            record.sugar < 70 ? 'bg-yellow-400' : 'bg-emerald-400'
                                        } group-hover:opacity-80`}
                                    style={{ height: `${(record.sugar / 200) * 100}%` }}
                                ></div>
                                {/* Label */}
                                <span className="text-[10px] text-gray-400 mt-2 rotate-45 md:rotate-0 truncate w-full text-center">
                                    {new Date(record.timestamp).getDate()}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Weight Chart (Line-like visualization using bars for simplicity but styled differently) */}
                <Card title="Weight Fluctuations" className="h-[450px] p-6">
                    <div className="h-full flex items-end justify-between gap-2 pt-8 pb-4 relative">
                        {/* Reference Line */}
                        <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-gray-300 w-full z-0"></div>

                        {chartData.map((record, idx) => (
                            <div key={idx} className="flex flex-col justify-end items-center flex-1 h-full group relative z-10">
                                <div className="absolute -top-12 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                    {record.weight} kg
                                </div>
                                {/* Dot representation for weight */}
                                <div
                                    className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm transition-all duration-300 group-hover:scale-150"
                                    style={{ marginBottom: `${((record.weight - 60) / 40) * 100}%` }} // Scale relative to 60-100kg range
                                ></div>
                                <span className="text-[10px] text-gray-400 absolute bottom-0 rotate-45 md:rotate-0">
                                    {new Date(record.timestamp).getDate()}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Check In History Table */}
            <Card title="Detailed Activity Log" className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="p-5 font-bold text-gray-600 uppercase text-xs tracking-wider">Date</th>
                                <th className="p-5 font-bold text-gray-600 uppercase text-xs tracking-wider">Status</th>
                                <th className="p-5 font-bold text-gray-600 uppercase text-xs tracking-wider">Medicine</th>
                                <th className="p-5 font-bold text-gray-600 uppercase text-xs tracking-wider">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredCheckIns.length > 0 ? filteredCheckIns.map((checkIn) => (
                                <tr key={checkIn.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="p-5 text-gray-900 font-medium whitespace-nowrap">
                                        {new Date(checkIn.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                    </td>
                                    <td className="p-5">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${checkIn.feeling === 'Good' ? 'bg-emerald-100 text-emerald-700' :
                                                checkIn.feeling === 'Okay' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                            {checkIn.feeling}
                                        </span>
                                    </td>
                                    <td className="p-5">
                                        {checkIn.medicineTaken ? (
                                            <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                                                <span className="text-lg">✓</span> Taken
                                            </span>
                                        ) : (
                                            <span className="text-red-500 font-bold text-sm flex items-center gap-1 opacity-50">
                                                <span className="text-lg">✕</span> Missed
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-5 text-gray-500 max-w-xs truncate group-hover:text-gray-900 transition-colors">
                                        {checkIn.notes || <span className="text-gray-300 italic">No notes</span>}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={4} className="p-12 text-center text-gray-400 flex flex-col items-center">
                                        <span className="text-4xl mb-4 grayscale opacity-30">📅</span>
                                        No records found for this period.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
