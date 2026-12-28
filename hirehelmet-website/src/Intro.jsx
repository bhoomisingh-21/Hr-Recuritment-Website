import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// Opening screen: helmet and name slide in, tagline follows, then the
// whole screen slides up to show the site. Click to skip.
export default function Intro({ onReveal, onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLeaving(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (leaving) onReveal();
  }, [leaving, onReveal]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-center px-5 cursor-pointer"
      onClick={() => setLeaving(true)}
      initial={{ y: 0 }}
      animate={{ y: leaving ? "-100%" : 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="flex items-center gap-3 sm:gap-6 py-2">
        <motion.img
          src="/assets/logo.png"
          alt=""
          className="w-16 sm:w-32"
          initial={{ x: "-60vw", rotate: -25 }}
          animate={{ x: 0, rotate: 0 }}
          transition={{ duration: 1, ease }}
        />
        <div className="overflow-hidden">
          <motion.p
            className="text-[2.6rem] sm:text-8xl font-bold tracking-tight leading-tight"
            initial={{ x: "-105%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            HireHelmet
          </motion.p>
        </div>
      </div>
      <div className="overflow-hidden mt-2 sm:mt-4">
        <motion.p
          className="text-lg sm:text-3xl text-gray-300 font-medium"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 1.15, ease }}
        >
          Your top recruitment partner
        </motion.p>
      </div>
    </motion.div>
  );
}
