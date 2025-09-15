import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import { exclusiveOffers } from '../assets/assets'
const ExclusiveOffers = () => {
    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-30'>
            <div className='flex flex-col items-center justify-between w-full md:flex-row '>
                <Title align='left' title='Exclusive Offer' subTitle='Take advantage of our 
            limited-time offers and special packages to enhance your stay 
            and create unforgettable memories'/>
                <div className='md:flex-row lg:flex-row font-medium cursor-pointer'>
                    <button className='mt-5'>View All Offers</button>
                    <img src={assets.arrowIcon} alt='arrow-icon' className='group-hover:translate-x-1
             transition-all w-25'/>
                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 
            lg:grid-cols-3 gap-6 mt-12'>
                {exclusiveOffers.map((item) =>  (
                        <div key={item._id} className='group relative flex
                     flex-col items-start
                    justify-between gap-1 
                    pt-12 md:pt-18 px-4 rounded-xl
                     text-white bg-no-repeat bg-cover bg-center'
                            style={{ backgroundImage: `url(${item.image})` }}>
                            <p className='px-3 py-1 absolute top-4 left-4 text-xs
                            bg-gray-500 text-white
                            font-medium rounded-full'> {item.priceOff}% OFF</p>
                            <div className=''>
                                <p className='text-2xl font-medium font-playfair text-black'>{item.title}</p>
                                 <p className='text-gray-900'>{item.description}</p>
                                  <p className='text-xs text-black mt-3'>{item.expiryDate}</p>
                            </div>
                        <button className='flex items-center 
                        font-medium gap-2 cursor-pointer mt-4 mb-5 text-black'>View Offers
                            <img className='invert group-hover:translate-x-1
                            transition-all w-5' src={assets.arrowIcon} alt='arrow-icon'/>
                        </button>
                        </div>

                    )
                )}
            </div>
        </div>
    )
}

export default ExclusiveOffers