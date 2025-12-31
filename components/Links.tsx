"use client"

import { headerData } from '@/constants/data'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

function Links() {

  const pathName = usePathname()

  return (
    <div className='hidden md:inline-flex w-1/3 items-center gap-7 text-sm capitalize font-normal text-gray-600'>
      {
        headerData?.map((item) => (
          <Link href={item.href} key={item?.title} className={`hover:text-rose-500 hoverEffect relative group ${pathName === item?.href && "text-rose-600"}`}>
            {item?.title}
            <span className={`absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-1/2 group-hover:left-0 ${pathName ===item?.href && "w-1/2"}`} />
            <span className={`absolute -bottom-0.5 right-1/2 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-1/2 group-hover:right-0 ${pathName===item?.href && "w-1/2"}`} />
          </Link>
        ))
      }
    </div>
  )
}

export default Links