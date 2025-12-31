import React from 'react'
import PriceFormater from './PriceFormater';

interface Props{
    price:number | undefined;
    discount:number | undefined;
    className?:string;
}
const  PriceView =({price,discount,className}:Props)=> {
  return (
 
        <div className="flex items-center gap-2">
            <PriceFormater amount={price} className='text-green-600'/>
            {price && discount && <PriceFormater  amount={discount +(discount * price)/100} className='line-through text-xs font-normal text-gray-500'/>}

        </div>
 
  )
}

export default PriceView