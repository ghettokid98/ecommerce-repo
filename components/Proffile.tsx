import { ShoppingBag, User, UserCircle, UserCircleIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

function CartIcon() {
  return (
    <Link href={"/profile"} className='group relative'>
      <UserCircleIcon className='w-5 h-5 hover:text-green-600 transion-all duration-300 ease-in-out '/>
    </Link>
  )
}

export default CartIcon