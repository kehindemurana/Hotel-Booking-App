import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData, roomsDummyData } from '../../assets/assets'

const Dashboard = () => {
    const [dashboardData, setDashboardData] = useState(dashboardDummyData)
    return (
        <div>
            <Title align='left' font='outfit' title='Dashboard'
                subTitle='Monitor Your room listings, track bookings and analyse revenue
        -all in one place. Stay updated with real-time insight to ensure smooth operations.'/>
            <div className='flex gap-4 my-8'>
                {/*Total Bookings*/}
                <div className='bg-primary/3 border border-primary/10
            rounded flex p-4 pr-8'>
                    <img src={assets.totalBookingIcon} alt="" className='max-sm:hidden h-10' />
                </div>

                <div className='flex flex-col sm:ml-4 font-medium bg-primary/3'>
                    <p className='text-blue-500 text-lg'>Total Bookings</p>
                    <p className='text-neutral-400
                text-base'>{dashboardData.totalBookings}</p>
                </div>
                {/* Total Revenue*/}
                <div className='bg-primary/3 border border-primary/10
            rounded flex p-4 pr-8'>
                    <img src={assets.totalRevenueIcon} alt="" className='max-sm:hidden h-10' />
                    <div className='flex flex-col sm:ml-4 font-medium'>
                        <p className='text-blue-500 text-lg'>Total Revenue</p>
                        <p className='text-neutral-400
                text-base'>$ {dashboardData.totalRevenue}</p>
                    </div>
                </div>
            </div>
            {/*Recent Bookings*/}
            <h2 className='text-xl text-blue-950/70 font-medium '>Recent Bookings</h2>
            <div className='w-full max-w-3xl text-left border 
                border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
                <table className='w-full'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
                            <th className='py-3 px-4 text-gray-800 font-medium '>Room Name</th>
                            <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
                            <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>
                        </tr>
                    </thead>
                    <tbody className='text-sm'>
                          {
                            dashboardData.bookings.map((item,index)=>(
                                <tr key={index}>
                                    <td className='py-3 px-4 text-gray-700
                                    border-t border-gray-300 '>
                                        {item.user.username}
                                    </td>
                                     <td className='py-3 px-4 text-gray-700
                                    border-t border-gray-300 '>
                                        {item.room}
                                    </td>
                                     <td className='py-3 px-4 text-gray-700
                                    border-t border-gray-300  text-center'>
                                       $ {item.totalPrice}
                                    </td>
                                    <td className='text-center '>
                                        <button className={`py-3 px-4 border-t md:ml-10
                                        border-gray-300 flex ${item.isPaid ? 'bg-green-200 rounded-md md:mb-4 ' : 'text-yellow-600 bg-amber-200 rounded-md md:mb-4'}`}>
                                            {item.isPaid ? 'Completed' : 'Pending'}
                                        </button>
                                    </td>
                                </tr>
                            ))
                          }
                    </tbody>

                </table>
            </div>
        </div>
    )
}

export default Dashboard