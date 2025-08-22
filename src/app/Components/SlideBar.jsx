// 'use client'
// import Image from 'next/image';
// import { IoIosCloseCircleOutline } from "react-icons/io";
// import { useSlideBar } from "../Components/SlideBarContext";

// export function SlideBar({ open, onClose }) {
//   const { selectedItem, count, handleIncrement, handleDecrement } = useSlideBar();

//   return (
//     <div className={`fixed inset-0 z-50 transition-opacity duration-700 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'
//       }`}>

//       <div
//         className="absolute inset-0 bg-black opacity-25"
//         onClick={onClose}
//       />

//       <div className={`fixed inset-0 md:inset-y-0 md:right-0 md:w-1/3 z-50 bg-white transition-transform duration-500 ease-in-out ${open ? 'translate-x-0 translate-y-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'
//         }`}>

//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 z-50 h-8 w-8 rounded-md bg-[#e2e5e9] hover:bg-red-600 cursor-pointer flex items-center justify-center text-black transition-colors duration-200"
//         >
//           <IoIosCloseCircleOutline size={25} />
//         </button>

//         <div className="min-h-screen min-w-screen absolute bottom-0 left-0 right-0 rounded-t-3xl  md:h-screen md:w-full bg-white md:rounded-l-3xl ">
//           {selectedItem ? (
//             selectedItemData ? (

//               <div className="text-center">

//                 <div className="bg-gray-50 p-6 rounded-lg">
//                   <div className="text-6xl mb-4">
//                     <Image src={selectedItemData.img} alt={selectedItemData.name} />
//                   </div>
//                   <h3 className="text-2xl font-bold mb-2">{selectedItemData.name}</h3>
//                   <p className="text-lg text-gray-600 mb-4">Per spoon: ₦{selectedItem.price}</p>
//                 </div>
//               </div>) : (
//               <div className="text-center text-red-500">
//                 <p>Item "{selectedContents}" not found</p>
//               </div>
//             )
//           ) : (
//             <div className="text-center text-gray-500">
//               <p>No item selected</p>
//             </div>
//           )}

//         </div>
//         <div className='footer h-[100px] fixed flex gap-3 justify-center align-center bottom-0 left-0 right-0 z-50 bg-white'>
//           <div className='flex gap-7 justify-around items-center p-3 w-[140px] h-[60px] rounded-md border-[#0b8754] border-1'>
//             <button className='text-[30px] ' onClick={handleDecrement} >-</button>
//             <span className='tex-black'>{count}</span>
//             <button className='text-[30px] ' onClick={handleIncrement}>+</button>
//           </div>
//           <div className='bg-[#0b8754] w-[230px] h-[60px] p-3 rounded-md text-white '><b>Add:</b></div>
//         </div>
//       </div>

//     </div >

//   )
// }