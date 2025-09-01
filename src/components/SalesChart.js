import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
    } from 'recharts';

    const data = [
    { date: 'Mar 01', sales: 48000 },
    { date: 'Mar 10', sales: 46000 },
    { date: 'Mar 15', sales: 32000 },
    { date: 'Mar 20', sales: 28000 },
    { date: 'Mar 25', sales: 40000 },
    { date: 'Mar 31', sales: 35000 },
    ];

    const SalesChart = () => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full lg:w-[90%]">
        <div className="flex justify-between items-center ">
            <div>
            <h2 className="text-lg font-semibold text-gray-700">Sales This Month</h2>
            <p className="text-sm text-gray-500">Users from all channels</p>
            </div>
            <div className="text-right">
            <div className="text-2xl font-bold text-gray-800">$4589.00</div>
            <p className="text-xs text-gray-500">Another $48,346 to Goal</p>
            </div>
        </div>

        <ResponsiveContainer  height={200} width={700}>
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="date" />
            <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
            <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
            <Bar dataKey="sales" fill="#1E90FF" radius={[8, 8, 0, 0]} barSize={30} />
            </BarChart>
        </ResponsiveContainer>
        </div>
    );
};

export default SalesChart;
