'use client';

import React, { useState } from "react";
import Image from "next/image";
import contents from "@/app/data/fooditem.js";
import { useRouter } from "next/navigation";

const Drinks = ({ itemPicked }) => {

    const router = useRouter();
    const handleAddPick = (content) => {    
        router.push(`/food/${content.id}`);
    }

    return (
        <div className="p-3  md:grid md:grid-cols-4">
            {
                contents.drinks.map((content) => (
                    <div key={content.name} className="flex fle-col w-screen justify-between items-center mt-3 border-b-1 p-6 ">
                        <div>
                            <p className="font-medium text-lg">{content.name}</p>
                            <span>Price: ₦{content.price} </span>
                        </div>
                        <div className="bg-[#e2e5e9] w-[100px] h-30 rounded-md flex flex-col justify-between items-center p-2">
                            <Image src={content.img} width={90} height={90} alt="content.name" />
                            <button onClick={() => handleAddPick(content)} className="bg-[#ebf5ff] w-[100px] px-4 py-2 text-[#0b8754] text-[20px] cursor-pointer"
                            >Add +
                            </button>

                        </div>
                    </div>
                ))
            }
        </div >
    );
}

export default Drinks;