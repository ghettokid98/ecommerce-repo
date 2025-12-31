"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductType } from "@/components/type";
import { Flame, Star } from "lucide-react";
import AddToWishList from "./AddToWishList";
import AddToCartButton from "./AddToCartButton";
import PriceView from "./PriceView";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: ProductType;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const isOutOfStock = product.stock === 0;


  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Product Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            className={`h-full w-full object-contain  transition-transform duration-700 group-hover:scale-110 ${isOutOfStock ? "opacity-40 grayscale" : ""
              }`}
            priority={product.id <= 3}
          />
        </Link>

        {/* Status Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.status === "new" && (
           <Link href={`/deal/${product.status}`}>
             <motion.span
              className="inline-flex items-center rounded-full bg-green-200 px-3 py-1 text-xs font-semibold text-black"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              NEW
            </motion.span>
           
           </Link>
          )}

          {product.status === "hot" && (
            <Link href={`/deal/${product.status}`}>
              <motion.span
                className="inline-flex items-center animate-bounce gap-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 text-xs font-semibold text-white shadow-md"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Flame size={12} className="fill-white" />
                HOT DEAL
              </motion.span>


            </Link>
          )}

          {isOutOfStock && (
            <motion.span
              className="inline-flex items-center rounded-full bg-gray-800 px-3 py-1 text-xs font-semibold text-white shadow-md"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              OUT OF STOCK
            </motion.span>
          )}
        </div>

        {/* Wishlist Button */}
        <motion.div
          className="absolute right-3 top-3"
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <AddToWishList
            product={product}
            className="rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110"
          />
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-4">
        {/* Brand & Category */}
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            {product.brand}
          </span>
          <span className="text-xs text-gray-400">
            {Array.isArray(product.category)
              ? product.category.join(", ")
              : product.category}
          </span>
        </div>

        {/* Product Name */}
        <Link href={`/products/${product.id}`}>
          <h3 className="mb-2 text-sm font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Short Description */}
        <p className="mb-4 text-xs text-gray-500 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-200 text-gray-200"
                  }`}
              />
            ))}
          </div>
          <span className="ml-1 text-xs text-gray-500">
            ({product.rating.toFixed(1)})
          </span>
        </div>

        {/* Price & Stock */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col gap-3">
            {/* Stock Indicator */}
            {!isOutOfStock && (
              <div className="mt-1 flex items-center gap-1">
                <div
                  className={`h-1.5 w-1.5 rounded-full ${product.stock > 10
                      ? "bg-green-500"
                      : product.stock > 5
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                />
                <span className="text-xs font-semibold text-gray-500">
                  {product.stock > 10 ? "In Stock" : `${product.stock} left`}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <PriceView price={product.price} discount={product.discountPrice} />
            </div>
          </div>

          {/* Add to Cart Button */}
          <AddToCartButton product={product} className="w-25 rounded-full" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
