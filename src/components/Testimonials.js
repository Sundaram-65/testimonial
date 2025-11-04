import React, { useState } from 'react'
import Card from './Card';
import { FiChevronLeft,FiChevronRight } from "react-icons/fi";

function Testimonials(props) {
    let reviews=props.reviews;
    let size=reviews.length;
    const[idx,setidx]=useState(0);
    function leftShiftHandler(){
        if(idx==0){
            setidx(size-1);
        }
        else{
            setidx(idx-1);
        }
    }
    function rightShiftHandler(){
        if(idx==size-1){
            setidx(0);
        }
        else{
            setidx(idx+1);
        }
    }
    function surpriseMeHandler(){

        let val=Math.floor((Math.random()*size));
        setidx(val);
    }
  return (
    <div className='w-[85vw] md:w-[700px] bg-white flex flex-col justify-center items-center mt-10 p-10 transition-all duration-700 hover:shadow-xl rounded-md'>
        {/* {
            reviews.map((obj)=>{
                return <Card  key={obj.id} review={obj}></Card>
            })
        } */}
        <Card review={reviews[idx]}></Card>

         <div className='text-3xl flex text-violet-400 mt-5 gap-3 font-bold mx-[48%]' >
            <button className='cursor-pointer hover:text-violet-500' onClick={leftShiftHandler}>
                <FiChevronLeft />
            </button>
            <button className='cursor-pointer hover:text-violet-500' onClick={rightShiftHandler}>
                <FiChevronRight />
            </button>
        </div>

        <div>
            <button className='bg-violet-700  rounded-md mt-5 text-white text-lg font-bold px-10 py-2 hover:bg-violet-900 transition-all duration-200 cursor-pointer' onClick={surpriseMeHandler}>
                  Surprise Me
            </button>
        </div>
    </div>
  )
}

export default Testimonials