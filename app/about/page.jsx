"use client";

import { motion } from "framer-motion";

export default function About() {
  const team = [
    {
      name: "Eleanor Wright",
      role: "Principal Architect",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Marcus Chen",
      role: "Lead Interior Designer",
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Sarah Jenkins",
      role: "Project Director",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="container mx-auto px-6 md:px-12 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl"
      >
        <h1 className="text-4xl md:text-7xl font-heading font-medium uppercase tracking-wide leading-tight">
          We believe architecture is the <span className="text-[#C5A059] italic pr-2">silent poetry</span> of space.
        </h1>
      </motion.div>

      <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Studio"
            className="w-full aspect-[4/3] object-cover grayscale opacity-80"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-2xl font-heading font-medium uppercase tracking-widest mb-6">Our Philosophy</h2>
          <div className="space-y-6 text-white/70 font-light leading-relaxed">
            <p>
              Founded in 2010, ARCH. emerged from a desire to strip away the unnecessary and focus on the essential. We design spaces that breathe, utilizing natural light, raw materials, and precise geometry to create environments that elevate the human experience.
            </p>
            <p>
              Every project is a dialogue between the site, the client, and our design principles. We don't just build structures; we sculpt atmospheres. Our approach is deeply rooted in minimalism, yet rich in tactile and emotional resonance.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mt-32 md:mt-48">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-medium uppercase tracking-wide">The Team</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-none"
            >
              <div className="overflow-hidden aspect-[3/4] bg-white/5 mb-6" data-cursor-hover="true">
                <img 
                  src={member.imageUrl} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>
              <h3 className="text-xl font-heading font-medium uppercase tracking-widest group-hover:text-[#C5A059] transition-colors">{member.name}</h3>
              <p className="text-white/50 text-sm mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
