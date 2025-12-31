"use client"

import { TextAlignStart } from 'lucide-react'
import React, { useState } from 'react'
import SideMenu from './SideMenu'

function MobileMenu() {

  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsSideBarOpen(!isSideBarOpen)}>
        <TextAlignStart className='text-rose-600 md:hidden hover:text-black duration-300 ease-in-out transition-all hover:cursor-pointer ' />
      </button>

      <div className="md:hidden">
        <SideMenu isOpen={isSideBarOpen} onClose={()=>setIsSideBarOpen(false)}/>
      </div>

    </>
  )
}

export default MobileMenu