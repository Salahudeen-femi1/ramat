'use client'

import React, { useEffect } from 'react'
import Image from "next/image";
import { useRouter } from "next/navigation";


const LandingPage = async () => {
    const router = useRouter()

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/checkOut')
        }, 4000)
        return () => clearTimeout(timer)

    }, [])

    return (
        <div className="  flex items-center justify-center">
            <div className='w-screen h-screen'>
                <div className='width-full h-screen flex justify-center items-center bg-[#0b8754]'>
                    <div className="logo flex-col absolute z-60 flex items-center justify-center">
                        <div className="text-white text-[90px] font-bold ">
                            <Image src="/ramat logo.jpg" alt="logo" width={200} height={200} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LandingPage;