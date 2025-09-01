import React from 'react'
import SalesCard from '../components/SalesCard'
import SalesAreaChart from '../components/SalesAreaChart'
import SalesTable from '../components/SalesTable'

const Sales = () => {
    return (
        <div>
            <SalesCard/>
            <SalesAreaChart/>
            <div className='mt-5'>
                <SalesTable/>
            </div>
            
        </div>
    )
}

export default Sales