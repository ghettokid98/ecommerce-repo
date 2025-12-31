"use client";

import React from "react";
import Container from "./Container";
import Title from "./Title";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/constants/data";
import { motion } from "framer-motion";

export default function LatestBlog() {
  return (
    <Container>
      <div className="mb-10 mt-10 lg:mb-20">
        <Title>Latest Blog</Title>

        <motion.div
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              className="group bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 cursor-pointer transition-transform hover:scale-[1.03] hover:shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
            >
              {/* Thumbnail */}
              <Link
                href={`/blogs/${blog.id}`}
                className="relative block h-48 w-full overflow-hidden"
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </Link>

              {/* Content */}
              <div className="p-5 flex flex-col gap-2">
                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-400 uppercase font-medium tracking-wide">
                  <span>{blog.category}</span>
                  <span>{new Date(blog.date).toLocaleDateString()}</span>
                </div>

                {/* Title */}
                <Link href={`/blogs/${blog.id}`}>
                  <h3 className="text-sm md:text-base font-semibold text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors">
                    {blog.title}
                  </h3>
                </Link>

                {/* Excerpt */}
                <p className="text-xs text-gray-500 line-clamp-3">
                  {blog.excerpt}
                </p>

                {/* Author */}
                <div className="mt-3 text-xs text-gray-600 font-medium">
                  By {blog.author}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Container>
  );
}
