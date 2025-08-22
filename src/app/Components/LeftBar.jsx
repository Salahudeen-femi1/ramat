'use client'

import React, { useState } from "react";
import Image from "next/image";
import { PiBowlFood } from "react-icons/pi";
import { RiDrinks2Line } from "react-icons/ri";
import { FaWineGlass } from "react-icons/fa6";
import FoodContents from "./FoodContents";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LeftBar = () => {
    const pathname = usePathname()
    const navLink = [
        { name: 'Food', href: "/checkOut/food", icon: <PiBowlFood className="? 'text-[25px] text-[#65686c]'" /> },
        { name: 'Protein', href: "/checkOut/swallow", icon: <PiBowlFood /> },
        { name: 'Drinks', href: "/checkOut/drinks", icon: <RiDrinks2Line /> },
        { name: 'Wine', href: "/checkOut/wine", icon: <FaWineGlass /> }
    ]

    return (
        <div className="">
            <div className="h-screen w-full flex flex-col gap-6  ">
                <div className="logo flex flex-col items-center gap-2 p-3">
                    <div className="font-medium text-[20px] border-3 bg-white rounded-full p-2 border-[#0b8754]">R</div>
                    <p className="font-medium text-[30px]">Ramat</p>
                </div>

                {
                    navLink.map((link) => {
                        const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/')
                        return (
                            <Link key={link.name} href={link.href}
                                className={`flex gap-2 items-center w-[200px] p-3 ml-5 ${isActive
                                    ? 'bg-[#0b8754] text-white font-medium'
                                    : 'bg-white text-[#898989]'
                                    }`}
                            >
                                <span className={isActive ? 'text-white text-xl' : 'text-[#0b8754] text-xl'}>{link.icon} </span>
                                {link.name}</Link>
                        )
                    })
                }
            </div>
        </div>
    );
}

export default LeftBar;