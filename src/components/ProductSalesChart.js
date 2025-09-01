import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
    } from 'recharts';

    const data = [
    { name: "Shoes", value: 4589 },
    { name: "Gaming", value: 3450 },
    { name: "Electronics", value: 8045 },
    { name: "Clothing", value: 3540 },
    ];

    const COLORS = ["#00C49F", "#0088FE", "#FFBB28", "#FF8042"];

    const ProductSalesChart = () => {
    return (
        <div className="bg-white p-1 rounded-lg shadow-md w-full h-[320px] flex flex-col">
        {/* Header */}
        <div>
            <h3 className="text-lg font-semibold text-gray-700">Product Sales</h3>
            <p className="text-sm text-gray-500 ">By Category</p>
        </div>

        {/* Chart */}
        <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={55}
                fill="#8884d8"
                label
                >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                </Pie>
                <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
            </PieChart>
            </ResponsiveContainer>
        </div>

        {/* Footer */}
        <div className="text-center">
            <div className="text-xl font-bold text-gray-800">$18,084</div>
            <span className="text-sm text-gray-500">This Month</span>
        </div>
        </div>
    );
};

export default ProductSalesChart;
