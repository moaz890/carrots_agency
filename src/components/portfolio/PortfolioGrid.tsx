"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

interface Project {
  id: string;
  name: string;
  slug: string;
  industry: string;
  industryTag: string;
  description: string;
  image: string;
  liveUrl: string;
  caseStudyUrl: string;
  tech: string[];
  featured: boolean;
}

interface PortfolioGridProps {
  projects: Project[];
}

const categories = ["All", "Healthcare", "Real Estate", "Legal"];

export default function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "All") return true;
    return project.industry === activeCategory;
  });

  return (
    <div className="flex flex-col gap-12">
      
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

      {/* ── Projects Grid ── */}
      <div className="grid md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300 animate-fadeIn"
          >
            
            {/* Image Wrapper */}
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 border-b border-neutral-100">
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4">
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full bg-neutral-900/90 text-white backdrop-blur-xs">
                  {project.industry}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="p-7 flex flex-col gap-5 flex-1">
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-neutral-900 tracking-tight leading-snug group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-500"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 mt-auto pt-4 border-t border-neutral-100 w-full">
                <Button
                  href={project.caseStudyUrl}
                  variant="secondary"
                  size="sm"
                  className="w-full justify-center text-xs font-bold py-2.5"
                >
                  Read Case Study
                </Button>
                
                {project.liveUrl !== "#" && (
                  <Button
                    href={project.liveUrl}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-center text-xs font-bold py-2.5"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Website
                  </Button>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
