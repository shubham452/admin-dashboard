import React from 'react'
import StatCard from '../components/StatCard';
import { FaDollarSign, FaCreditCard, FaReceipt } from 'react-icons/fa';
import { cardData } from '../data/dummy';
import NewCustomerCard from '../components/NewCustomerCard';
import SalesChart from '../components/SalesChart';
import ProductSalesChart from '../components/ProductSalesChart';
import RecentTransaction from '../components/RecentTransaction';
import StockReport from '../components/StockReport';

const iconMap = {
    FaDollarSign: <FaDollarSign />,
    FaCreditCard: <FaCreditCard />,
    FaReceipt: <FaReceipt />
};
const Dashboard = () => {

    console.log(cardData);
    return (
        <div>
            {/**Card */}
            <div className="flex flex-wrap gap-6">
                {cardData.map((card,index)=>(
                    <StatCard
                        key={index}
                        title={card.title}
                        amount={card.amount}
                        percent={card.percent}
                        color={card.color}
                        icon={iconMap[card.icon]}
                    />
                ))}
                <NewCustomerCard/>
                
                
            </div>
            <div className="flex flex-wrap gap-2 mt-6 items-start">
                <div className="w-full lg:w-[69%]">
                    <SalesChart />
                </div>
                <div className="w-full lg:w-[30%]">
                    <ProductSalesChart />
                </div>
            </div>
            <div className="flex flex-wrap gap-4 mt-6">
                <RecentTransaction />
                <StockReport />
            </div>


        </div>
    )
}

export default Dashboard