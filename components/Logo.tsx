import { Eye, Rose, TextAlignStart } from 'lucide-react'
import MobileMenu from './MobileMenu'
import Link from 'next/link'
import { cn } from '@/lib/utils'

function Logo({className,spanDesign}:{className?:string,spanDesign?:string}) {
    return (
      <Link href={"/"} className=' flex items-center justify-center gap-2'>
        <h2 className={cn("text-xl   text-black-900 tracking-wider hover:text-rose-500 uppercase font-bold hoverEffect group font-sans",className)}><span className={cn("text-rose-800 duration ease-in-out transion ",spanDesign)}>T</span>echVision</h2>
        {/* <Eye className='text-green-300'/> */}
        <Rose className='text-rose-500 animate-bounce hidden md:flex'/>
      </Link>
    )
}

export default Logo