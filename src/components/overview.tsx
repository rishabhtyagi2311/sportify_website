import React from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import type { Variants } from 'framer-motion';
import mockup from "./../assets/sportify_front-portrait.png";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function HeroSection() {
  // --- Mouse Tracking for the Premium Interactive Hover Glow ---
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 max-w-7xl mx-auto overflow-hidden group"
    >
      {/* --- 1. Interactive Hover Spotlight (Appears on Hover) --- */}
      <motion.div
        className="pointer-events-none absolute -inset-px z-0 transition duration-500 opacity-0 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              800px circle at ${mouseX}px ${mouseY}px,
              rgba(134, 239, 172, 0.08), /* Soft Green */
              transparent 80%
            ),
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(147, 197, 253, 0.12), /* Blue-300 Inner Glow */
              transparent 80%
            )
          `,
        }}
      />

      {/* --- 2. Full-Screen Dotted Pattern Overlay --- */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#80808040_1.5px,transparent_1.5px)] bg-[size:24px_24px] [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)] pointer-events-none" />

      {/* --- Ambient Static Glows (Subtle baseline colors) --- */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen z-0" />
      <div className="absolute bottom-0 right-10 w-[600px] h-[600px] bg-green-500/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* --- LEFT COLUMN: Text Content --- */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">

          <motion.div variants={fadeUp} className="space-y-6">
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] text-white">
              Master The <br />
              {/* Gradient integrating Green, Blue-300, and White */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-300 to-white drop-shadow-sm">
                Sports Person
              </span> <br /> In You.
            </h1>

            {/* Badge relocated here as per your code, infused with Blue & White */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 backdrop-blur-md border border-blue-900/50 shadow-[0_0_15px_rgba(147,197,253,0.1)] my-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              <span className="text-sm font-medium text-blue-100">Coming Soon to iOS & Android</span>
            </motion.div>

            <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
              The ultimate unified digital ecosystem for players, parents, and organizers. Discover academies, book premium venues, and experience pro-level live scoring—all in one app.
            </p>
          </motion.div>

        </motion.div>

        {/* --- RIGHT COLUMN: Adjacent Mockup Image --- */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center lg:justify-end mt-12 lg:mt-0"
        >

          {/* Main Mockup Image with Continuous Floating Animation */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative z-10 w-full max-w-[320px] md:max-w-[380px]"
          >
            {/* Mixed Soft glow directly behind the phone */}
            <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 via-blue-400/20 to-transparent blur-3xl rounded-[3rem] -z-10" />

            <img
              src={mockup}
              alt="Sportify App Interface"
              className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}