"use client";

import { motion } from "framer-motion";

export default function Template({ children }) {
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-full h-full bg-[#FAFAFA] z-40 origin-bottom"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}
