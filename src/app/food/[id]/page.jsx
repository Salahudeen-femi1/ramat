'use client'
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import contents from '@/app/data/fooditem.js';
import Image from 'next/image';
import { useSlideBar } from '@/app/components/SlidebarContext';
import { GoArrowLeft } from "react-icons/go";
import Link from 'next/link';


export default function Dynamic() {
  const { count, handleIncrement, handleDecrement, totalPrice, handleReset, cart, addToCart } = useSlideBar();

  const [food, setFood] = useState(null);
  const { id } = useParams()
  const router = useRouter();

  useEffect(() => {
    const allItems = [
      ...contents.allfood,
      ...contents.combos,
      ...contents.wine,
      ...contents.drinks
    ];
    const selected = allItems.find(item => item.id === Number(id));
    setFood(selected);
  }, [id]);

  if (!food) {
    return <div>Loading...</div>;
  }

  const handleAddToCart = () => {
    addToCart({
      ...food,
      count,
      totalPrice
    })
    router.back();
  }

  return (
    <div>
      <div className="bg-[#e2e5e9] rounded-md flex flex-col justify-between items-center p-2">
        <Image src={food.img} width={200} height={90} alt={food.name} />
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 z-50 h-8 w-11 flex justify-center rounded-xl bg-white "
        >
          <GoArrowLeft size={30} />
        </button>
      </div>
      <div className='absolute z-50 top-50 bg-white h-[600px] w-full p-5 flex flex-col gap-1 '>
        <p><b>A plate of Rice with Chicken</b></p>
        <p className='text-[#65686c] '>1 plate of Jollof rice, fried rice, plantain and chiken</p>
        <p><b>from ₦{food.price}</b></p>

        <div>
          <div>

          </div>

        </div>

      </div>

      <div className='footer h-[100px] fixed flex gap-3 justify-center align-center bottom-0 left-0 right-0 z-50 bg-white'>
        <div className='flex gap-7 justify-around items-center p-3 w-[140px] h-[60px] rounded-md border-[#0b8754] border-1'>
          <button className='text-[30px] ' onClick={handleDecrement} >-</button>
          <span className='tex-black'>{count}</span>
          <button className='text-[30px] ' onClick={handleIncrement}>+</button>
        </div>

        <button onClick={handleAddToCart}
          className='bg-[#0b8754] w-[230px] h-[60px] p-3 rounded-md text-white flex justify-center text-[20px] font-semibold '
        >
          Add ₦{totalPrice}
        </button>
        
      </div>
    </div >
  )
}