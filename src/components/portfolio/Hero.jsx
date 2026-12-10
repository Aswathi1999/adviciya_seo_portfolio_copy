'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';

const Hero = () => {
  const floatingChips = [
    { text: 'Websites', delay: 0, x: 100, y: 50 },
    { text: 'Apps', delay: 0.2, x: -80, y: 80 },
    { text: 'SEO + AEO', delay: 0.4, x: 120, y: -60 },
    { text: 'Digital Transformation', delay: 0.6, x: -100, y: -40 },
    { text: 'Videos & Creatives', delay: 0.8, x: 90, y: 100 }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/50 via-background to-purple-950/50"></div>
      
      {/* Hero content */}
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-blue-400">World-Class Portfolio</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
              Work that turns{' '}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                bold ideas
              </span>{' '}
              into scalable digital experiences.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-6">
              From websites and apps to SEO + AEO, creatives, and videos — here's how we've helped brands think it, do it, and win it.
            </p>

            <p className="text-sm text-muted-foreground mb-8">
              Explore selected projects across software development, digital transformation, web, mobile, and visibility growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white group"
                asChild
              >
                <a href="mailto:dm@adviciya.com">
                  Start a Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-accent"
              >
                Download Portfolio PDF
              </Button>
            </div>
          </motion.div>

          {/* Right: Floating project cards */}
          <motion.div
            className="relative hidden lg:block h-[600px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {/* Floating chips */}
            {floatingChips.map((chip, index) => (
              <motion.div
                key={index}
                className="absolute px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-white/10 text-sm font-medium"
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0.7, 1, 0.7],
                  x: [chip.x, chip.x + 20, chip.x],
                  y: [chip.y, chip.y - 20, chip.y]
                }}
                transition={{
                  delay: chip.delay,
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                style={{
                  left: `${50 + chip.x}px`,
                  top: `${300 + chip.y}px`
                }}
              >
                {chip.text}
              </motion.div>
            ))}

            {/* Glassmorphic project preview cards */}
            <motion.div
              className="absolute top-20 right-10 w-64 h-40 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl border border-white/10 p-4 shadow-2xl"
              animate={{
                y: [0, -10, 0],
                rotateZ: [0, 2, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <div className="w-full h-full rounded-lg bg-gradient-to-br from-blue-600/30 to-purple-600/30"></div>
            </motion.div>

            <motion.div
              className="absolute bottom-32 left-10 w-56 h-36 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/10 p-4 shadow-2xl"
              animate={{
                y: [0, 10, 0],
                rotateZ: [0, -2, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5
              }}
            >
              <div className="w-full h-full rounded-lg bg-gradient-to-br from-purple-600/30 to-pink-600/30"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-border rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-1.5 bg-foreground rounded-full mt-2"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;