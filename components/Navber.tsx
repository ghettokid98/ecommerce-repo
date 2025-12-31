import React from 'react'
import Container from './Container'
import Logo from './Logo'
import Links from './Links'
import { SearchIcon } from 'lucide-react'
import Searchbar from './Searchbar'
import CartIcon from './CartIcon'
import FavoriteIcon from './FavoriteIcon'
import MobileMenu from './MobileMenu'
import Proffile from "./Proffile"


function Navber() {
    return (
        <div className=" py-5 border-b border-b-black/20 sticky top-0 z-50 bg-white/70 backdrop-blur-md">
            <Container className='flex items-center justify-between'>
                {/* Logo */}
              
                   <div className="flex w-auto md:w-1/3 items-center gap-2.5 md:gap-0 justify-start">
                     <MobileMenu/>
                     <Logo />
                   </div>

                {/* links */}
             
                    <Links />

                {/* icons */}
                <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
                <Searchbar/>
                <CartIcon/>
                <FavoriteIcon/>
                <Proffile/>
                
                </div>
            </Container>
        </div>
    )
}

export default Navber