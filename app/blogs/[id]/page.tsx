"use client";

import { blogs } from "@/constants/data";
import { BlogType } from "@/components/type";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function BlogDetails() {
  const params = useParams();
  const id = Number(params.id);
  const blog = blogs.find((item) => item.id === id);

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto pt-20 text-center">
        <h2 className="text-2xl font-bold text-red-500">Blog Not Found</h2>
        <p className="text-gray-600 mt-2">
          The blog you're looking for doesn't exist.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 ">
      {/* Image */}
      <div className="w-full h-[350px] relative rounded-xl overflow-hidden">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Title */}
      <h1 className="mt-8 text-3xl md:text-4xl font-bold">{blog.title}</h1>

      {/* Meta */}
      <div className="mt-3 flex items-center gap-4 text-gray-500 text-sm">
        <span>✍️ {blog.author}</span>
        <span>📅 {blog.date}</span>
        <span className="px-3 py-1 rounded-full bg-gray-200 text-gray-700 text-xs">
          {blog.category}
        </span>
      </div>

      {/* Content */}
      <div className="mt-8 text-gray-700 leading-7">
        {blog.excerpt}
      </div>
    </div>
  );
}
