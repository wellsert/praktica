import React from "react"
    //import { User } from "lucide-react"; 
const HeaderComponent = () => {
  return (
    <div className='flex justify-between items-center'>
        <img className='mt-6 ml-15 mb-8' src="./public/Logo.svg" alt="photo" />
        <div className='flex mt-12 justify-berween mb-8 ml-30'>
            <a href='#' className='text-zinc-600 ml-9 text-xl whitespace-nowrap'>услуги</a>
            <a href='#' className='text-zinc-600 ml-9 text-xl whitespace-nowrap'>о нас</a>
            <a href='#' className='text-zinc-600 ml-9 text-xl whitespace-nowrap'>польза продукта</a>
            <a href='#' className='text-zinc-600 ml-9 text-xl whitespace-nowrap'>оборудование</a>
            <a href='#' className='text-zinc-600 ml-9 text-xl whitespace-nowrap'>этапы работы</a>
            <a href='#' className='text-zinc-600 ml-9 text-xl whitespace-nowrap'>отзывы</a>
        </div>
        <button id="ryi" className='w-47 h-13 rounded-2xl text-2xl font-normal text-stone-50 bg-green-300 ml-50 mr-15 mt-8 shadow-lg pb-1.5 mb-8'>связаться</button>
    </div>
  )
}


export default HeaderComponent