"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

const projectsData = [
  {
    id: 1,
    title: "The Glass Pavilion",
    category: "Residential",
    shortDesc: "Minimalist living space with seamless nature integration.",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Onyx Headquarters",
    category: "Commercial",
    shortDesc: "Brutalist commercial architecture emphasizing raw materials.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Lumina Penthouse",
    category: "Interior",
    shortDesc: "Luxury interior design focused on natural lighting.",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Cedar Retreat",
    category: "Residential",
    shortDesc: "A wooden cabin reimagined for modern luxury.",
    imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Vertex Gallery",
    category: "Commercial",
    shortDesc: "Contemporary art space with fluid geometry.",
    imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Aura Spa",
    category: "Interior",
    shortDesc: "Tranquil wellness environment with earthen tones.",
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  }
];

const categories = ["All", "Residential", "Commercial", "Interior"];

export default function Work() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projectsData.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <div className="container mx-auto px-6 md:px-12 py-32 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
      >
        <h1 className="text-5xl md:text-7xl font-heading font-medium uppercase tracking-wide">Selected Work</h1>
        
        <div className="flex flex-wrap gap-4 md:gap-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`text-sm uppercase tracking-widest transition-colors ${
                filter === category ? "text-[#C5A059]" : "text-white/50 hover:text-white"
              }`}
              data-cursor-hover="true"
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard {...project} link={`/work`} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
