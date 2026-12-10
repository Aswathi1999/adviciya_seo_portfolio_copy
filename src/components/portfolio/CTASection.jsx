'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/button';

// Pure CSS grid background - no component overhead
const GridBackground = () => (
  <div className="absolute inset-0 overflow-hidden opacity-[0.04]">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(99, 102, 241, 0.4) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99, 102, 241, 0.4) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
  </div>
);

// Sparkle positions
const sparklePositions = [
  { x: 10, y: 20, delay: 0 },
  { x: 85, y: 15, delay: 0.5 },
  { x: 20, y: 75, delay: 1 },
  { x: 90, y: 70, delay: 1.5 },
  { x: 50, y: 10, delay: 0.8 },
  { x: 75, y: 85, delay: 1.2 },
  { x: 5, y: 50, delay: 0.3 },
  { x: 95, y: 45, delay: 1.8 },
];

const CTASection = () => {
  const sectionRef = useRef(null);

  // Mouse-follow effect for the card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2, 2]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Staggered animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="py-6 sm:py-14 px-4 relative overflow-hidden"
      id="cta-section"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Section background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/img6.jpeg')" }}
      />
      {/* Dark overlay on section background */}
      <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />

      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="relative rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-800/40 shadow-2xl shadow-purple-200/20 dark:shadow-purple-900/10"
          style={{
            perspective: 1200,
            rotateX,
            rotateY,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* === LAYERED BACKGROUND === */}

          {/* Base: light gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-purple-50/80 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950" />

          {/* Radial gradient center glow */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,92,246,0.06) 0%, transparent 70%)',
            }}
          />

          {/* Grid pattern */}
          <GridBackground />

          {/* Animated spotlight - CSS instead of Framer Motion */}
          <div
            className="absolute w-[600px] h-[600px] rounded-full pointer-events-none animate-spotlight-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
              top: '50%',
              left: '50%',
            }}
          />

          {/* Floating orbs - CSS animations instead of Framer Motion */}
          <div className="absolute w-80 h-80 bg-purple-200/40 dark:bg-purple-500/15 -top-20 -left-20 rounded-full blur-3xl pointer-events-none animate-float-slow" />
          <div className="absolute w-72 h-72 bg-pink-200/30 dark:bg-pink-500/10 -bottom-16 -right-16 rounded-full blur-3xl pointer-events-none animate-float-slow-reverse" />
          <div className="absolute w-48 h-48 bg-indigo-200/25 dark:bg-indigo-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl pointer-events-none animate-float-slow-center" />

          {/* Sparkle particles - CSS animations instead of Framer Motion */}
          {sparklePositions.map((s, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-400/60 rounded-full"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                animation: `sparkle-pulse 2.5s ease-in-out ${s.delay}s infinite`,
              }}
            />
          ))}

          {/* Border beam - CSS animation instead of Framer Motion */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div
              className="absolute w-32 h-32 animate-border-beam"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.35), rgba(168,85,247,0.3), rgba(236,72,153,0.2))',
                filter: 'blur(20px)',
              }}
            />
          </div>

          {/* Top edge gradient line */}
          <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-purple-300/40 dark:via-purple-400/30 to-transparent" />

          {/* Noise texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* === CONTENT === */}
          <motion.div
            className="relative z-10 text-center py-4 sm:py-6 px-4 sm:px-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Top badge */}
            <motion.div variants={itemVariants} className="mb-0">

            </motion.div>

            {/* Main headline */}
            <motion.h2
              variants={itemVariants}
              className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 leading-[1.1] tracking-tight"
            >
              <span className="text-slate-800 dark:text-white">Ready for your next </span>
              <span
                className="bg-gradient-to-r from-purple-600 via-violet-500 to-pink-500 dark:from-purple-400 dark:via-violet-400 dark:to-pink-400 bg-clip-text text-transparent"
                style={{
                  WebkitBackgroundClip: 'text',
                }}
              >
                digital leap
              </span>
              <span className="text-purple-500 dark:text-purple-400">?</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-xl text-slate-500 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              Whether it&apos;s a website, app, SEO + AEO, or a video-led campaign —
              <span className="text-slate-800 dark:text-white font-medium"> let&apos;s build something that wins.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            >
              {/* Primary CTA */}
              <div className="hover:scale-[1.04] active:scale-[0.98] transition-transform">
                <Button
                  size="lg"
                  className="relative bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold text-base px-8 py-6 rounded-xl shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 transition-all duration-300 group overflow-hidden"
                  asChild
                >
                  <a href="https://www.adviciya.com/contact-us" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <span className="relative z-10">Start a Project</span>
                    <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    {/* Shine effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </a>
                </Button>
              </div>

              {/* Secondary CTA */}
              <div className="hover:scale-[1.04] active:scale-[0.98] transition-transform">
                <Button
                  size="lg"
                  className="border border-slate-200 dark:border-slate-600 bg-white/60 dark:bg-white/5 backdrop-blur-sm text-slate-700 dark:text-white hover:bg-purple-50/80 dark:hover:bg-white/10 hover:border-purple-300 dark:hover:border-purple-400/40 font-semibold text-base px-8 py-6 rounded-xl transition-all duration-300"
                  asChild
                >
                  <a href="tel:+917736677715" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Book a Strategy Call
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Contact info */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-start sm:items-center w-fit mx-auto sm:w-auto"
            >
              <a
                href="mailto:dm@adviciya.com"
                className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300 group"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-500/15 border border-purple-200 dark:border-purple-500/30 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/25 group-hover:border-purple-400 dark:group-hover:border-purple-400/60 transition-all duration-300 shrink-0">
                  <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </span>
                <span className="text-base font-semibold tracking-wide">dm@adviciya.com</span>
              </a>
              <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
              <a
                href="tel:+917736677715"
                className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300 group"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-500/15 border border-purple-200 dark:border-purple-500/30 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/25 group-hover:border-purple-400 dark:group-hover:border-purple-400/60 transition-all duration-300 shrink-0">
                  <Phone className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </span>
                <span className="text-base font-semibold tracking-wide">+91 77366 77715</span>
              </a>
            </motion.div>

            {/* Portfolio note */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 dark:text-slate-500 text-base mt-6 tracking-wide"
            >
              Prefer sharing? Use this page as our portfolio snapshot.
            </motion.p>
          </motion.div>

          {/* Bottom edge gradient line */}
          <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-purple-300/30 dark:via-purple-400/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
