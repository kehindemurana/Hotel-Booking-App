import React from 'react'
import { assets } from '../assets/assets'

const StarRating = ({rating = 4}) => {
  return (
    <div className='flex md:flex-row lg:flex-row'>
        {Array(5).fill(0).map((_, index) => (
                                <img src={rating > index ? assets.starIconFilled : assets.starIconOutlined}
                                 key={index} alt='' className='w-4 h-4'/>
                            ))}
    </div>
  )
}

export default StarRating