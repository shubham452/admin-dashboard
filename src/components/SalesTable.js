import React from 'react'
import {sales} from '../data/dummy'
const getStatusStyle = (status) => {
    switch (status) {
        case 'Completed':
            return 'bg-green-100 text-green-700';
        case 'Pending':
            return 'bg-yellow-100 text-yellow-700';
        case 'Cancelled':
            return 'bg-red-100 text-red-700';
        default:
            return 'bg-gray-100 text-gray-700';
        }
    };
const SalesTable = () => {
    return (
        <div className="bg-white shadow-md rounded-2xl p-6 overflow-x-auto">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>
        <table className="min-w-full text-sm text-left">
            <thead>
            <tr className="text-gray-500 border-b">
                <th className="py-2 px-4">Order No</th>
                <th className="py-2 px-4">Customer</th>
                <th className="py-2 px-4">Item</th>
                <th className="py-2 px-4">Order Value</th>
                <th className="py-2 px-4">Payment Status</th>
                <th className="py-2 px-4">Order Date</th>
                <th className="py-2 px-4">Status</th>
            </tr>
            </thead>
            <tbody>
            {sales.map((txn) => (
                <tr key={txn.orderNo} className={`border-b ${getStatusStyle(txn.status)} hover:bg-gray-50`}>
                <td className="py-2 px-4">{txn.orderNo}</td>
                <td className="py-2 px-4">{txn.customer}</td>
                <td className="py-2 px-4">{txn.item}</td>
                <td className="py-2 px-4">{txn.value}</td>
                <td className="py-2 px-4">{txn.paymentStatus}</td>
                <td className="py-2 px-4">{txn.date}</td>
                <td className="py-2 px-4">
                    <span className='px-2 py-1 rounded-full text-xs font-medium'>
                    {txn.status}
                    </span>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>
    )
}

export default SalesTable