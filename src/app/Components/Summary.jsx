import React from 'react'
import Image from 'next/image';
import { useSlideBar } from '@/app/components/SlidebarContext';
import { MdDelete } from "react-icons/md";
import { useRouter } from 'next/navigation';

export default function Summary() {
    const [dropdown, setDropdown] = React.useState(true);
    const [packs, setPacks] = React.useState([]);
    const { cart, handleDelete, handleIncrement, handleDecrement, count, totalPrice } = useSlideBar()
    const router = useRouter();

    return (
        <div>
            <div className='p-3 bg-gray-100 mt-4'>
                <p className='text-[20px] font-semibold'>Order Summary</p>
            </div>

            <div>
                <div className='flex items-center gap-2 p-3 font-semibold'>
                    <Image src={'/ramat logo.jpg'} alt='Ramat Logo' width={25} height={25} />
                    <p>Ramat Kitchen - Saki</p>
                </div>
            </div>
            <div className='flex flex-col gap-2 p-3'>
                {cart.map((item, index) => (
                    <div key={index} className='items-center '>
                        <div className='flex justify-end w-full gap-4 mb-4 p-3'>
                            <button onClick={() => router.back()} className='border-2 rounded-full p-2' >
                                <p>+ Add another item</p>
                            </button>
                            <button onClick={() => handleDelete(index)} className='bg-red-50 rounded-full p-3 text-red-500 '>
                                <MdDelete size={25} />
                            </button>
                        </div>

                        <div className='flex justify-between p-3'>
                            <div className='flex gap-3'>
                                <Image src={item.img} alt={item.name} width={50} height={50} />
                                <div>
                                    <p className='text-[20px]'>{item.name}</p>
                                    <p className='font-semibold text-12px'>₦{totalPrice}</p>
                                </div>
                            </div>
                            <div className='flex gap-5 items-center'>
                                <div className='flex gap-4 justify-around items-center p-2 py-4 w-[90px] h-[25px] rounded-full border-1 border-black'>
                                    <button className='text-[25px] ' onClick={handleDecrement} >-</button>
                                    <span className='tex-black'>{count}</span>
                                    <button className='text-[25px] ' onClick={handleIncrement}>+</button>
                                </div>
                                <p className='text-[15px]'>{count} x ₦{item.totalPrice}</p>
                            </div>
                        </div>

                        {/* {
                            active === 'Tour Order' && (
                                <button onClick={() => setActive('Delivery and Payment')} className="fixed z-50 bottom-5 left-1/2 -translate-x-1/2  items-center mt-5 
                              bg-[#0b8754] text-white p-3 font-semibold rounded-md text-[20px] w-[350px] "
                                >
                                    Make Payment
                                </button>
                            )
                        } */}
                    </div>
                ))}
            </div>

        </div>
    )
}
