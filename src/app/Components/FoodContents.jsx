'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import contents from '@/app/data/fooditem.js';
import { useSlideBar } from "../components/SlidebarContext";
import Link from "next/link";

const FoodContent = () => {
    const router = useRouter()
    const { selectItem, cart } = useSlideBar();

    const handleAddPick = (content) => {
        router.push(`/food/${content.id}`);
        selectItem(content);
    }

    return (
        <div className="relative p-3 md:grid md:grid-cols-4">
            {
                contents.allfood.map((content) => (
                    <div key={content.id} className="flex w-screen justify-between items-center mt-3 border-b-1 p-6 ">
                        <div>
                            <p className="font-medium text-lg">{content.name}</p>
                            <span>Per spoon: ₦{content.price} </span>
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

            {
                cart.length > 0 && (
                    <button onClick={() => router.push('/orderProceed')} className="fixed z-50 bottom-15 left-1/2 -translate-x-1/2  items-center mt-5 
                        bg-[#0b8754] text-white p-3 font-semibold rounded-md text-[20px] w-[350px] "
                    >
                        Proceed to order ({cart.length} items)
                    </button>
                )}
        </div >



    );
}

export default FoodContent;