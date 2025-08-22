'use client';
import React, { createContext, useContext, useState } from 'react';
import contents from '@/app/data/fooditem.js';

const SlideBarContext = createContext();

export function SlideBarProvider({ children }) {
    const [ slideBar, setSlideBar ] = useState(false);
    const [ count, setCount ] = useState(1);
    const [ price, setPrice ] = useState(0);
    const [ cart, setCart ] = useState([]);

    const addToCart = (item ) => {
        setCart((prev) => [...prev, item]);
    }

    const clearCart = () => setCart([]);

    const openSlideBar = () => {
        setSlideBar(true);
    };

    const closeSlideBar = () => {
        setSlideBar(false);
    };

    const selectItem = (item) => {
        setPrice(Number(item.price))
    }

    const handleIncrement = () => {
       setCount(prevCount => prevCount + 1);
    }
     const handleDecrement = () => {
        if (count > 1){
            setCount(prevCount =>  prevCount - 1 );
        }
     }
     const totalPrice = price * count;

    const handleDelete = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
        setCount(1);
    }

    return (
        <SlideBarContext.Provider value={{
            slideBar,
            openSlideBar,
            closeSlideBar,
            selectItem,
            count,
            handleIncrement,
            handleDecrement,
            totalPrice,
            price,
            cart, addToCart, clearCart,
            handleDelete
        }}>
            {children}
        </SlideBarContext.Provider>
    );
}

export function useSlideBar() {
    const context = useContext(SlideBarContext);
    if (!context) {
        throw new Error('useSlideBar must be used within SlideBarProvider');
    }
    return context;
}