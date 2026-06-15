"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");
    
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        e.target.reset();
      }, 3000);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-6 md:px-12 py-32 min-h-screen grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-heading font-medium uppercase tracking-wide mb-8">
          Let's talk about your next project.
        </h1>
        <p className="text-lg text-white/70 font-light mb-12">
          Whether you're looking to build a commercial space or your dream home, our team is ready to bring your vision to life.
        </p>
        
        <div className="space-y-8 text-sm uppercase tracking-widest text-white/70">
          <div>
            <h4 className="text-white mb-2">Email</h4>
            <a href="mailto:hello@arch.studio" className="hover:text-[#C5A059] transition-colors" data-cursor-hover="true">hello@arch.studio</a>
          </div>
          <div>
            <h4 className="text-white mb-2">Phone</h4>
            <a href="tel:+1234567890" className="hover:text-[#C5A059] transition-colors" data-cursor-hover="true">+1 (555) 123-4567</a>
          </div>
          <div>
            <h4 className="text-white mb-2">Office</h4>
            <p>1200 Architecture Blvd<br />New York, NY 10001</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col justify-center"
      >
        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="relative">
            <input 
              type="text" 
              id="name"
              required
              placeholder=" "
              className="peer w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
            />
            <label htmlFor="name" className="absolute left-0 top-4 text-white/50 uppercase text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[#C5A059] peer-focus:text-[10px] peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-white/50">
              Your Name
            </label>
          </div>
          
          <div className="relative">
            <input 
              type="email" 
              id="email"
              required
              placeholder=" "
              className="peer w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
            />
            <label htmlFor="email" className="absolute left-0 top-4 text-white/50 uppercase text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[#C5A059] peer-focus:text-[10px] peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-white/50">
              Email Address
            </label>
          </div>
          
          <div className="relative">
            <input 
              type="text" 
              id="subject"
              required
              placeholder=" "
              className="peer w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
            />
            <label htmlFor="subject" className="absolute left-0 top-4 text-white/50 uppercase text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[#C5A059] peer-focus:text-[10px] peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-white/50">
              Project Subject
            </label>
          </div>
          
          <div className="relative">
            <textarea 
              id="message"
              required
              placeholder=" "
              rows="4"
              className="peer w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C5A059] transition-colors resize-none"
            ></textarea>
            <label htmlFor="message" className="absolute left-0 top-4 text-white/50 uppercase text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[#C5A059] peer-focus:text-[10px] peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-white/50">
              Project Details
            </label>
          </div>
          
          <button 
            type="submit" 
            disabled={status !== "idle"}
            className={`w-full py-4 font-semibold uppercase tracking-widest text-sm flex justify-center items-center h-[52px] transition-colors ${
              status === "success" ? "bg-[#C5A059] text-white" : "bg-white text-black hover:bg-[#C5A059] hover:text-white"
            }`}
            data-cursor-hover="true"
          >
            {status === "idle" && "Send Message"}
            {status === "loading" && (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
            )}
            {status === "success" && "Message Sent!"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
