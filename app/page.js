"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featuredProjects = [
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
    }
  ];

  return (
    <>
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-50"
          >
            <source src="https://cdn.pixabay.com/video/2019/08/13/25964-353273397_large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0A0A0A]/30 mix-blend-multiply" />
        </div>

        <div className="container relative z-10 mx-auto px-6 md:px-12 mt-20 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="overflow-hidden"
          >
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-medium tracking-tight uppercase max-w-6xl mx-auto leading-[1.05]">
              Shaping <span className="text-[#C5A059] italic pr-2">Future</span> Spaces
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 text-lg md:text-xl text-white/70 max-w-2xl font-light"
          >
            We craft premium architectural experiences that blend elegant minimalism with visionary design.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12"
          >
            <a 
              href="#featured" 
              className="inline-flex items-center gap-3 text-sm uppercase tracking-widest hover:text-[#C5A059] transition-colors"
              data-cursor-hover="true"
            >
              Discover Work
              <div className="w-8 h-[1px] bg-current" />
            </a>
          </motion.div>
        </div>
      </section>

      <section id="featured" className="py-32 px-6 md:px-12 container mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-medium uppercase tracking-wide">
            Featured Projects
          </h2>
          <a href="/work" className="hidden md:inline-block text-sm uppercase tracking-widest hover:text-[#C5A059] transition-colors" data-cursor-hover="true">
            View All Work &rarr;
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <ProjectCard {...project} link={`/work`} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center md:hidden">
          <a href="/work" className="inline-block text-sm uppercase tracking-widest border border-white/20 rounded-full px-8 py-3 hover:bg-white hover:text-black transition-colors" data-cursor-hover="true">
            View All Work
          </a>
        </div>
      </section>
    </>
  );
}
