"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectCard({ title, category, imageUrl, shortDesc, link = "#" }) {
  return (
    <Link href={link} className="group block w-full" data-cursor-hover="true">
      <motion.div 
        className="relative w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-white/5"
        whileHover="hover"
        initial="initial"
      >
        <motion.div
          variants={{
            initial: { scale: 1 },
            hover: { scale: 1.05 }
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={imageUrl || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.div>
      
      <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <div>
          <h3 className="text-2xl font-heading font-medium tracking-wide group-hover:text-[#C5A059] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-white/50 text-sm mt-1">{shortDesc}</p>
        </div>
        <div className="text-xs uppercase tracking-widest px-3 py-1 border border-white/20 rounded-full text-white/70">
          {category}
        </div>
      </div>
    </Link>
  );
}
