import React,{useState} from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
  } from 'recharts';
export const dailySales = [
    { date: 'Jul 4', revenue: 1200 },
    { date: 'Jul 5', revenue: 2100 },
    { date: 'Jul 6', revenue: 1800 },
    { date: 'Jul 7', revenue: 2600 },
    { date: 'Jul 8', revenue: 1500 },
    { date: 'Jul 9', revenue: 3000 },
    { date: 'Jul 10', revenue: 2700 },
  ];
  
export const weeklySales = [
    { week: 'Week 23', revenue: 9800 },
    { week: 'Week 24', revenue: 10500 },
    { week: 'Week 25', revenue: 11300 },
    { week: 'Week 26', revenue: 12700 },
    { week: 'Week 27', revenue: 14200 },
    { week: 'Week 28', revenue: 13500 },
  ];
  export const monthlySales = [
    { month: 'Feb', revenue: 38000 },
    { month: 'Mar', revenue: 42000 },
    { month: 'Apr', revenue: 46000 },
    { month: 'May', revenue: 50000 },
    { month: 'Jun', revenue: 53000 },
    { month: 'Jul', revenue: 48000 },
  ];
    
const SalesAreaChart = () => {
    const [timeFrame, setTimeFrame]= useState('daily');
    const data=timeFrame==='daily'?dailySales:
            timeFrame==='monthly'?monthlySales:weeklySales;

    const xKey=timeFrame==='daily'?'date':timeFrame==='weekly'?'week':'month'
    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="mb-4 flex gap-6 items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-700">Sales Over Time</h2>
            <div className="flex gap-4">
            {['daily', 'weekly', 'monthly'].map((frame) => (
                <label key={frame} className="flex items-center gap-2 text-sm text-gray-600">
                <input
                    type="radio"
                    value={frame}
                    checked={timeFrame === frame}
                    onChange={(e) => setTimeFrame(e.target.value)}
                    className="accent-blue-600"
                />
                {frame.charAt(0).toUpperCase() + frame.slice(1)}
                </label>
            ))}
            </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
            </defs>
            <XAxis dataKey={xKey} stroke="#888888" />
            <YAxis stroke="#888888" />
            <CartesianGrid strokeDasharray="3 3" />
            <Tooltip />
            <Area
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorRevenue)"
            />
            </AreaChart>
        </ResponsiveContainer>
        
    </div>
    )
}

export default SalesAreaChart