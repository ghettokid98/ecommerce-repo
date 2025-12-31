import React, { FC } from 'react'
import Logo from './Logo';
import { X } from 'lucide-react';
import { headerData } from '@/constants/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SocialMedia from './SocialMedia';

interface sidebarProps{
    isOpen:boolean;
    onClose:()=>void;
}
const SideMenu:FC<sidebarProps>=({isOpen, onClose})=> {
    const pathName = usePathname()
  return (
    <div className={`fixed insert-y-0 h-screen top-0 bottom-0 left-0 z-50 w-full bg-black/50 text-white shadow-xl ${isOpen? "translate-x-0" : "-translate-x-full"} transition-all ease-in-out duration-300`}>

    <div className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-green-400 flex flex-col gap-6">
        <div className="flex justify-between gap-5 items-center">
            <Logo className='text-white' spanDesign="group-hover:text-white"/>
            <button onClick={onClose} className='hover:text-green-300 duration-300 ease-in-out transition'><X/></button>
        </div>

        <div className="flex flex-col space-y-3.5 font-semibold tracking-wider">
            {
                headerData?.map((item)=>(
                    <Link onClick={onClose} href={item?.href} key={item?.title} className={`cursor-pointer hover:text-green-400 duration ease-in-out transition ${pathName === item?.href && "text-green-400"}`}>
                    {item.title}
                    </Link>
                ))
            }
        </div>

        <SocialMedia/>


    </div>
    </div>
  )
}

export default SideMenu