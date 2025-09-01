import React from 'react'
import {transactions} from '../data/dummy'
const RecentTransaction = () => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md w-full lg:w-[49%]">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Product Delivery</h3>
            <button className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">Order Details</button>
        </div>
        <div className="space-y-3">
            {transactions.map((tx, i) => (
            <div key={i} className="flex items-center justify-between border-b pb-2">
                <div>
                <div className="font-semibold text-gray-800">{tx.product}</div>
                <div className="text-xs text-gray-500">To: {tx.to} &nbsp; | &nbsp; From: {tx.from}</div>
                </div>
                <div className={`text-sm px-3 py-1 rounded-full text-white bg-${tx.color}-500`}>
                {tx.status}
                </div>
            </div>
            ))}
        </div>
    </div>
    )
}

export default RecentTransaction