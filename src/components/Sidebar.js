import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    FaTachometerAlt,
    FaBoxOpen,
    FaChartLine,
    FaUsers,
    FaUserTie,
    } from 'react-icons/fa';

    const Sidebar = () => {
    const links = [
        { name: 'Dashboard', path: '/', icon: <FaTachometerAlt /> },
        { name: 'Orders', path: '/orders', icon: <FaBoxOpen /> },
        { name: 'Sales', path: '/sales', icon: <FaChartLine /> },
        { name: 'Customers', path: '/customers', icon: <FaUsers /> },
        { name: 'Employees', path: '/employees', icon: <FaUserTie /> },
    
    ];

    return (
        <aside
        className="w-64 min-h-screen text-white sticky top-0 flex flex-col"
        style={{
            background: 'linear-gradient(to bottom, #57C785, #EDDD53)',
        }}
        >
        {/* Logo/Header */}
        <div className="p-6 text-3xl font-bold border-b border-white/30">
            ::DASHBO:)
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2">
            {links.map((link) => (
            <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-md transition ${
                    isActive
                    ? 'bg-[#437B8F] text-white font-semibold'
                    : 'text-white hover:bg-[#437B8F] hover:text-white'
                }`
                }
            >
                {link.icon}
                <span>{link.name}</span>
            </NavLink>
            ))}
        </nav>
        </aside>
    );
};

export default Sidebar;
