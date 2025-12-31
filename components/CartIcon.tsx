"use client"

import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'





const CartIcon = () => {
  const loggedin = useState(false)
  const router = useRouter()
  if(!loggedin){
    return
    router.push("deal")
  }



  return (
    <Link href={"/cart"} className='group relative'>
      <ShoppingBag className='w-5 h-5 hover:text-green-600 transion-all duration-300 ease-in-out ' />
      <span className='absolute -top-1 -right-1 bg-rose-500  text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center'>0</span>
    </Link>
  )
}

export default CartIcon