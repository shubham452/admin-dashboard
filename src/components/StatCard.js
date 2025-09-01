import React from 'react'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
const StatCard = ({title, amount, percent, color,icon}) => {
    return (
        <div
        className="w-60 h-36 rounded-xl p-4 flex items-center justify-between shadow-md text-white"
        style={{ backgroundColor: color }}
        >
        {/* Left: Circular Progress */}
        <div className="w-16 h-16">
            <CircularProgressbar
            value={percent}
            text={`${percent}%`}
            styles={buildStyles({
                textSize: '24px',
                pathColor: '#fff',
                textColor: '#fff',
                trailColor: 'rgba(255,255,255,0.2)',
            })}
            />
        </div>

        {/* Right: Info */}
        <div className="flex flex-col items-end">
            <div className="text-lg font-semibold">{amount}</div>
            <div className="text-sm">{title}</div>
            <div className="text-xs opacity-80">Last 24 hours</div>
            <div className="text-xl mt-1">{icon}</div>
        </div>
        </div>
    )
}

export default StatCard