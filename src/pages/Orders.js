import React from 'react'
import { customerOrders } from '../data/dummy';
const Orders = () => {
    return (
        <div className="bg-yellow-100 p-4 rounded-lg shadow-md overflow-auto">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">Customer Orders</h1>
        <table className="w-full text-left text-sm text-gray-600 ">
            <thead>
            <tr className="border-b text-gray-500">
                <th className="py-2">Order no.</th>
                <th>Customer</th>
                <th>Item</th>
                <th>Status</th>
                <th>Packed</th>
                <th>Fulfilled</th>
                <th>Invoiced</th>
                <th>Paid</th>
                <th>Order Total</th>
                <th>Created date</th>
                <th>Last Updated</th>
            </tr>
            </thead>
            <tbody>
            {customerOrders.map((order, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                <td className="py-3 font-medium">{order.orderNo}</td>
                <td>{order.customerName}</td>
                <td>{order.item}</td>
                <td>
                    <span className="bg-purple-100 text-purple-700 px-2 py-3 text-xs rounded-full">
                    {order.status}
                    </span>
                </td>
                <td>{order.packed ? '✔' : '-'}</td>
                <td>{order.fulfilled ? '✔' : '-'}</td>
                <td>{order.invoiced ? '✔' : '-'}</td>
                <td>{order.paid ? '✔' : '-'}</td>
                <td>{order.total}</td>
                <td>{order.created}</td>
                <td>{order.updated}</td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>
    )
}

export default Orders