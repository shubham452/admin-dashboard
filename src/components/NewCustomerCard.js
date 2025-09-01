import React from 'react';
import { FaEllipsisV } from 'react-icons/fa';
import avatar from '../data/avatar.jpg';
import avatar2 from '../data/avatar2.jpg';
import avatar3 from '../data/avatar3.png';
import avatar4 from '../data/avatar4.jpg';

const avatarUrl = [avatar, avatar2, avatar3, avatar4];

const NewCustomerCard = () => {
    return (
        <div className="bg-white w-80 h-36 rounded-xl p-4 shadow-md flex flex-col justify-between">
        {/* Header */}
        <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-600">
            New Customers
            </h3>
            <FaEllipsisV className="text-gray-400 cursor-pointer text-sm" />
        </div>

        {/* Avatars + Label */}
        <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
            {avatarUrl.map((url, i) => (
                <img
                key={i}
                src={url}
                alt="avatar"
                className="w-9 h-9 rounded-full border-2 border-white object-cover"
                />
            ))}
            <span className="bg-gray-200 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-gray-600">
                +48
            </span>
            </div>
            <div className="text-s text-gray-500">Today's Heroes</div>
        </div>

        {/* Stat */}
        <div className="text-xl font-bold text-gray-800">4.5K</div>
        </div>
    );
};

export default NewCustomerCard;
