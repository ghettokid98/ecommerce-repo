"use client"

import React, { useState, useEffect } from 'react'
import HomeTabBar from './HomeCategory'
import { productTypes } from '@/constants/data'
import { Loader2 } from 'lucide-react'
import NoProductAvailable from './NoProductAvailable'
import { ProductType } from './type'
import ProductCard from './ProductCard'
import { products as productData } from "@/constants/data"
import { AnimatePresence, motion } from "framer-motion"
import Link from 'next/link'
import Container from './Container'


function ProductGrid() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState("all");


  const handleSelectedCategory = (category: string) => {
    setSelectedTab(category)
    if (category === "all") {
      setProducts(productData)
    } else {
      const filteredProducts = productData.filter(item => item.category === category.toLocaleLowerCase())
      setProducts(filteredProducts)
    }
  }



  useEffect(() => {
    setTimeout(() => {
      setProducts(productData);
      setLoading(false);
    }, 1000);
  }, []);



  return (
    <Container>
      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mt-8">

          {/* Category Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {productTypes?.map((item) => (
              <button
                key={item.title}
                onClick={() => handleSelectedCategory(item.value.toLowerCase())}
                className={`
          border border-rose-500 px-4 py-1.5 rounded-full text-sm 
          transition duration-300 ease-in-out hover:bg-rose-300 hover:border-black hover:text-white
          ${selectedTab === item.value.toLowerCase() ? "bg-rose-400 text-white" : ""}
        `}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* See All Button */}
          <Link
            href="/shop"
            className="
      border border-rose-500 px-4 py-1.5 rounded-full text-sm 
      transition duration-300 ease-in-out hover:bg-rose-300 hover:border-black hover:text-white
      w-fit
    "
          >
            See All
          </Link>
        </div>


        {loading ? (
          <div className="flex flex-col items-center justify-center py-10 min-h-80 gap-4 bg-gray-100 w-full mt-10">
            <div className="space-x-2 flex items-center text-rose-600 animate-pulse">
              <Loader2 className='w-5 h-5 animate-spin' />
              <span>Product is loading....</span>
            </div>
          </div>

        ) : products.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-10">
            {products.map((product) => (
              <AnimatePresence key={product.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}

                >
                  <ProductCard product={product} />
                </motion.div>
              </AnimatePresence>
            ))}
          </div>
        ) : (
          <NoProductAvailable selectedTab={selectedTab} />
        )}
      </div>
    </Container>
  )
}

export default ProductGrid
