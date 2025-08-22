import React from 'react'

export default function Makepayment() {
    return (
        <div>
            <button onClick={() => setActive('Delivery and Payment')} className="fixed z-50 bottom-5 left-1/2 -translate-x-1/2  items-center mt-5 
                bg-[#0b8754] text-white p-3 font-semibold rounded-md text-[20px] w-[350px] "
            >
                Make Payment
            </button>

        </div>
    )
}
