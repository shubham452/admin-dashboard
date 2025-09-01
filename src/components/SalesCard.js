import React from 'react'

const data = [
    { name: "Total Sales", value: "$124,000", color: "bg-blue-300" },
    { name: "Orders Completed", value: "1,230", color: "bg-green-300" },
    { name: "Average Order Value", value: "$45.60", color: "bg-yellow-200" },
    { name: "Conversion Rate", value: "4.5%", color: "bg-pink-300" },
    ];

    const SalesCard = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {data.map((info, i) => (
            <div
            key={i}
            className={`${info.color} text-white shadow-md rounded-2xl p-4 hover:shadow-lg transition-all duration-300`}
            >
            <div className="text-md font-bold text-gray-500">{info.name}</div>
            <div className="text-xl font-semibold text-gray-800">{info.value}</div>
            </div>
        ))}
    </div>
    );
};

export default SalesCard;
