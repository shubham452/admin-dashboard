import React, { useMemo, useState } from 'react';
import { customers } from '../data/dummy';
import { FaUser, FaSortDown, FaSortUp } from 'react-icons/fa';

const Customers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOrder, setSortOrder] = useState('desc'); // can be 'asc' or 'desc'
    const itemsPerPage = 8;

    // Filter by name, email or location
    const filteredList = useMemo(()=>{
        return customers.filter((c)=>
        `${c.name} ${c.email} ${c.location}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
        );
    },[searchTerm]);

    // Sort by dateJoined
    const sortedList = useMemo(()=>{
        return [...filteredList].sort((a, b) => {
            const dateA = new Date(a.dateJoined);
            const dateB = new Date(b.dateJoined);
            return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
        });
    },[filteredList,sortOrder])

    // Pagination
    const totalPages = Math.ceil(sortedList.length / itemsPerPage);
    const paginatedCustomers = useMemo(() => {
        return sortedList.slice(
          (currentPage - 1) * itemsPerPage,
          currentPage * itemsPerPage
        );
    }, [sortedList, currentPage]);

    const toggleSortOrder = () => {
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Customer List</h2>

        <input
            type="text"
            placeholder="Search by name, email, or location"
            value={searchTerm}
            onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
            }}
            className="w-full max-w-md mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700">
                <tr>
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Location</th>
                <th className="p-3 cursor-pointer" onClick={toggleSortOrder}>
                    <span className="flex items-center gap-1">
                    Date Joined {sortOrder === 'asc' ? <FaSortUp /> : <FaSortDown />}
                    </span>
                </th>
                </tr>
            </thead>
            <tbody>
                {paginatedCustomers.map((c, i) => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{(currentPage - 1) * itemsPerPage + i + 1}</td>
                    <td className="p-3 flex items-center gap-2">
                    <FaUser className="text-gray-500" /> {c.name}
                    </td>
                    <td className="p-3">{c.email}</td>
                    <td className="p-3">{c.location}</td>
                    <td className="p-3">{c.dateJoined}</td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>

        {/* Pagination Buttons */}
        {totalPages > 1 && (
            <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                key={idx}
                onClick={() => setCurrentPage(idx + 1)}
                className={`px-3 py-1 rounded ${
                    currentPage === idx + 1
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
                >
                {idx + 1}
                </button>
            ))}
            </div>
        )}
        </div>
    );
};

export default Customers;
