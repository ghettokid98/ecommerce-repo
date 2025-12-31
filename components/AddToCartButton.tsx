"use client"

import { ProductType } from './type'
import { Button } from './ui/button';
import { ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props{
    product:ProductType;
    className?:string;
}
function AddToCartButton({product,className}:Props) {
    const isOutOfStock = product?.stock ===0;
    const handleAddToCart = ()=>{
        window.alert("addded to cart")
    }

  return (
    <div>
        <Button
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className={cn("w-full bg-rose-500 text-white text-[10px] shadow-none border border-rose-400 font-semibold tracking-wide hover:text-white hover:bg-rose-400 duration-300 transition ease-in-out", className)}
        >
            <ShoppingBag className='w-4 h-4'/>{
                isOutOfStock ? "out of stock" : "Add to Cart"
            }
        </Button>
    </div>
  )
}

export default AddToCartButton