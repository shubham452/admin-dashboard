import React from 'react';
import { employees } from '../data/dummy';

const getStatusStyle = (status) => {
    switch (status) {
        case 'Active':
        return 'bg-green-100 text-green-700';
        case 'Inactive':
        return 'bg-red-100 text-red-700';
        case 'On Leave':
        return 'bg-yellow-100 text-yellow-700';
        default:
        return 'bg-gray-100 text-gray-700';
    }
    };

    const EmployeesTable = () => {
    return (
        <div className="p-6 bg-white shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Employees</h2>

        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700">
                <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Department</th>
                <th className="p-3">Joining Date</th>
                <th className="p-3">Status</th>
                </tr>
            </thead>
            <tbody>
                {employees.map((emp) => (
                <tr key={emp.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{emp.id}</td>
                    <td className="p-3">{emp.name}</td>
                    <td className="p-3">{emp.email}</td>
                    <td className="p-3">{emp.department}</td>
                    <td className="p-3">{emp.dateJoined}</td>
                    <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(emp.status)}`}>
                        {emp.status}
                    </span>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        </div>
    );
};

export default EmployeesTable;
