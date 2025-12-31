"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Title from "./Title";
import { LayoutGrid } from "lucide-react";
import Container from "./Container";
import { motion } from "framer-motion";

interface Props {
  categories: {
    id: number;
    title: string;
    value: string;
    count: number;
    url: string;
  }[];
}

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const HomeCategory = ({ categories }: Props) => {
  return (
    <Container>
      <div className="bg-white border border-gray-300 my-10 md:my-20 p-5 lg:p-8 rounded-xl shadow-sm">
        <Title className="border-b border-gray-200 pb-3 text-lg md:text-xl flex items-center gap-2">
          <LayoutGrid size={18} className="text-rose-500" />
          Popular Categories
        </Title>

        <motion.div
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {categories?.map((category, index) => (
            <motion.div
              key={category.id}
              className="
                bg-gray-100 rounded-xl flex items-center gap-4 p-4
                border border-transparent group cursor-pointer
                transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg
                hover:border-green-400
              "
              variants={cardVariants}
              transition={{ delay: index * 0.15, type: "spring", stiffness: 300, damping: 25 }}
            >
              {category.url && (
                <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg border border-gray-300 group-hover:border-green-500 transition-all duration-300">
                  <Image
                    src={category.url}
                    alt={category.title}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}

              <div className="flex flex-col">
                <span className="text-base font-semibold text-gray-800 group-hover:text-green-700 transition-colors">
                  {category.title}
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-bold text-green-700">({category.count})</span>{" "}
                  items available
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Container>
  );
};

export default HomeCategory;
