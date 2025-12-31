import React from 'react'
import { ProductType } from './type'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const  AddToWishList=({className,product}:{className:string,product:ProductType}) =>{
  return (
    <div className={cn("absolute top-1 right-2 z-10 ")}>
        <div className='p-2.5 rounded-full bg-rose-600 text-white hover:bg-rose-400  duration-300 transition ease-in-out'>
            <Heart size={20}/>
        </div>
    </div>
  )
}

export default AddToWishList