import React from 'react'

import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircleIcon } from "lucide-react"
import { useSlideBar } from '@/app/components/SlidebarContext';
import { CiCirclePlus } from "react-icons/ci";

export default function DelivePayment() {
  const { count, totalPrice } = useSlideBar()

  return (
    <div className='p-3'>
      <Alert variant="destructive" className='border-0'>
        <AlertCircleIcon />
        <AlertDescription>
          <p>Deliry requires PIN confirmation</p>
        </AlertDescription>
      </Alert>
      <hr />

      <div className='p-3 bg-gray-100 mt-4'>
        <p className='text-[20px] font-semibold'>Payment Summary</p>
      </div>

      <div className='flex justify-between p-3'>
        <span>Sub-total ({count} item)</span>
        <span>₦{totalPrice}</span>
      </div>

      <div className='flex justify-between p-3'>
        <span>Delivery Fee </span>
        <span>₦0</span>
      </div>

      <div className='flex justify-between p-3'>
        <span>Serivice Fee </span>
        <span>₦0</span>
      </div>

      <div className='flex justify-between p-3'>
        <span className='font-semibold'>Total</span>
        <span>₦{totalPrice}</span>
      </div>

      <div className='p-3 bg-gray-100 mt-4 flex justify-between items-center'>
        <p className='text-[20px] font-semibold'>Payment Method</p>
        <CiCirclePlus size={25}/>
      </div>
    </div>
  )
}
