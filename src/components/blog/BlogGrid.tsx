"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  categoryTag: string;
  author: string;
  image: string;
}

interface BlogGridProps {
  posts: Post[];
}

const categories = ["All", "Healthcare", "Legal", "Real Estate", "General Business"];

export default function BlogGrid({ posts }: BlogGridProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    if (activeCategory === "All") return true;
    return post.category === activeCategory;
  });

  return (
    <div className="flex flex-col gap-12 animate-fadeIn">
      
      {/* ── Category Filters ── */}
      <div className="flex flex-wrap justify-center items-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
              activeCategory === category
                ? "bg-primary border-primary text-white shadow-sm"
                : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* ── Posts Grid ── */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300"
          >
            
            {/* Image Wrapper */}
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 border-b border-neutral-100">
              <Image
                src={post.image}
                alt={`${post.title} cover`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute top-4 left-4">
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full bg-neutral-900/90 text-white backdrop-blur-xs">
                  {post.category}
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col gap-4 flex-1">
              
              <div className="flex items-center gap-3 text-[10px] text-neutral-400 font-semibold">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-neutral-900 tracking-tight leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex justify-between items-center mt-auto pt-4 border-t border-neutral-100">
                <span className="text-[10px] font-bold text-neutral-600">
                  By {post.author}
                </span>
                
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                >
                  Read Article →
                </Link>
              </div>

            </div>

          </article>
        ))}
      </div>

    </div>
  );
}
