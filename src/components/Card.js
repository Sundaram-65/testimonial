import React from 'react'
import { FaQuoteLeft } from "react-icons/fa";
import { FaQuoteRight } from "react-icons/fa";
function Card(props) {
    let review=props.review;

  return (
    <div className='flex flex-col md:relative justify-evenly '>
        <div className=' absolute z-10 top-[-7rem] mx-auto'>
              <img src={review.image} className='aspect-square rounded-full w-[140px] h-[140px] z-25'></img>
              <div className='aspect-square rounded-full w-[140px] h-[140px] z-[-10] bg-violet-400 absolute top-[-6px] left-[10px]'></div>
        </div>

        <div className='text-center  mt-7'>
            <p className='font-bold text-2xl capitalize tracking-wider'>{review.name}</p>
        </div>

         <div className='text-center mt-1'>
            <p className='text-sm text-violet-300  uppercase '>{review.job}</p>
        </div>

        <div className='text-center mt-5 mx-auto text-violet-400'>
             <FaQuoteLeft />
        </div>

        <div className='text-center text-slate-500'>
             <p>{review.text}</p>
        </div>

        <div className='text-center mt-5 mx-auto text-violet-400'>
              <FaQuoteRight />
        </div>

       
       
    </div>
  )
}

export default Card