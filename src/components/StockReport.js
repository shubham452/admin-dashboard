import React from 'react'
import { stockData } from '../data/dummy'

const StockReport = () => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md w-full lg:w-[49%] overflow-x-auto">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Stock Report</h3>
            <button className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">View Stock</button>
        </div>
        <table className="w-full text-sm text-gray-700">
            <thead>
            <tr className="text-left border-b">
                <th className="py-1">Item</th>
                <th>ID</th>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
                <th>Qty</th>
            </tr>
            </thead>
            <tbody>
            {stockData.map((s, i) => (
                <tr key={i} className="border-b">
                <td className="py-2">{s.item}</td>
                <td>{s.id}</td>
                <td>{s.date}</td>
                <td>${s.price}</td>
                <td className={`font-semibold ${s.status === 'In Stock' ? 'text-green-500' : 'text-red-500'}`}>
                    {s.status}
                </td>
                <td>{s.qty} PCS</td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>
    )
}

export default StockReport