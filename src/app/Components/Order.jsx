'use client'
import React from 'react'
import { useState } from 'react';
import { GoArrowLeft } from "react-icons/go";
import Summary from '../Components/Summary';
import { useRouter } from 'next/navigation';
import DeliveryPayment from '../Components/DeliveryPayment'
import Makepayment from '../Components/Makepayment'

export default function page() {
    const [active, setActive] = useState('Your Order');
    const router = useRouter();

    return (
        <div>
            <button className='p-3 flex gap-2 items-center font-semibold'
                onClick={() => router.back()}
            >
                <GoArrowLeft size={20} />
                <p>Checkout</p>
            </button>

            <div className="flex gap-2 p-3 justify-center items-center">
                <div className='flex flex-col gap-2'>
                    <label>Your Order</label>
                    <button onClick={() => setActive('Your Order')}
                        className={`${active === 'Your Order' ? 'bg-[#0b8754] rounded-lg  w-[180px] h-[10px] ' : 'bg-[#0b8754] rounded-lg w-[180px] h-[10px] '}`}>
                    </button>
                </div>
                <div className='flex flex-col gap-2'>
                    <label>Delivery and Payment</label>
                    <button onClick={() => setActive('Delivery and Payment')}
                        className={`${active === 'Delivery and Payment' ? 'bg-[#0b8754] rounded-lg  w-[180px] h-[10px] ' : 'bg-gray-300 rounded-lg w-[180px] h-[10px] '}`}>
                    </button>
                </div>
            </div>

            {
                active === 'Your Order' && (
                    <button onClick={() => setActive('Delivery and Payment')} className="fixed z-50 bottom-5 left-1/2 -translate-x-1/2  items-center mt-5 
                              bg-[#0b8754] text-white p-3 font-semibold rounded-md text-[20px] w-[350px] "
                    >
                        Make Payment
                    </button>
                )
            }

            {active === 'Your Order' && (<Summary />)}
            {active === 'Delivery and Payment' && (<DeliveryPayment />)}
        </div>

    )
}
