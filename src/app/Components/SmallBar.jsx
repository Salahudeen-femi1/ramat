'use client'
import React, { useState } from 'react'
import FoodContents from './FoodContents'
import Drinks from './Drinks'
import Wine from './Wine'
import Combo from './Combo'
import Image from 'next/image'
import { MdLocationOn } from "react-icons/md";
import { IoMdCart } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { CiStar } from "react-icons/ci";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useRouter } from 'next/navigation';


export default function SmallBar() {

    const [active, setActive] = useState('All')
    const router = useRouter();    

    return (
        <div className='h-screen w-screen bg-white p-2 md:hidden '>
            <div className='w-screen p-5 flex items-center gap-3'>
                <Image src={'/ramat logo.jpg'} alt='Ramat Logo' width={30} height={30} />

                <div className='flex items-center gap-2 text-[#0b8754] '>
                    <MdLocationOn size={20} />
                    <div className='bg-[#ebf5ff] w-[250px] h-[40px]  placeholder:Location '></div>
                </div>

                <div className='flex gap-2'>
                    <button>
                        <IoMdCart size={25} className='text-[#0b8754]' />
                    </button>
                    <button  onClick={() => router.push('/profile')} >
                        <FaUserCircle size={25} className='text-[#ebf5ff]' />
                    </button>
                </div>
            </div>

            <div>
                <div className='flex align-center gap-4 items-center p-3 w-screen text-[13px] '>
                    <div className='flex gap-1 items-center'>
                        <CiStar size={20} />
                        <span>(4917)</span>
                    </div>
                    <div className='border-l border-gray-300 h-6'></div>
                    <div className='flex gap-1 items-center text-[#65686c]'>
                        Open untill 10:00pm
                        <MdKeyboardArrowRight size={30} className='text-[#0b8754]' />
                    </div>

                </div>
                <hr />
                <div className='flex justify-between items-center p-3 w-screen text-[13px] '>
                    <div>
                        <p className='text-[#65686c]'>Preparation time</p>
                        <span className='font-semibold'>31 - 41 min</span>
                    </div>
                    <div className='border-l border-gray-300 h-10'></div>
                    <div>
                        <p className='text-[#65686c]'>Delivery Feee</p>
                        <span className='font-semibold'>₦600</span>
                    </div>
                    <div className='border-l border-gray-300 h-10'></div>
                    <div className='h-[20px] bg-white/40 '></div>
                    <div>
                        <p className='text-[#65686c]'>Available Delivery Type</p>
                        <span className='font-semibold'>Instant Delivery</span>
                    </div>
                </div>

                <hr />
            </div>

            <div className='flex gap-4 mt-4 justify-center'>
                <button onClick={() => setActive('All')}
                    className={`border-b p-3  ${active === 'All' ? 'text-[#0b8754] border-b-2 border-[#0b8754] text-semibold text-xl' : ' text-[#898989]'}`}
                >All</button>
                <button onClick={() => setActive('Combos')}
                    className={` border-b p-3  ${active === 'Combos' ? 'text-[#0b8754] border-b-2 border-[#0b8754] text-semibold text-xl' : ' text-[#898989]'}`}
                >Comboss</button>
                <button onClick={() => setActive('Drinks')}
                    className={`border-b p-3   ${active === 'Drinks' ? 'text-[#0b8754] border-b-2 border-[#0b8754] text-semibold text-xl' : ' text-[#898989]'}`}
                >Drinks</button>
                <button onClick={() => setActive('Wine')}
                    className={`border-b p-3 ${active === 'Wine' ? 'text-[#0b8754] border-b-2 border-[#0b8754] text-semibold text-xl' : ' text-[#898989]'}`}
                >Wine</button>

            </div>
            {active === 'All' && (<FoodContents />)}
            {active === 'Drinks' && (<Drinks />)}
            {active === 'Wine' && (<Wine />)}
            {active === 'Combos' && (<Combo />)}
        </div>
    )
}
