'use client';

import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Briefcase, Users, Award } from 'lucide-react';
import { Button } from '../ui/button';
import { useInView } from 'react-intersection-observer';
import SitePreviewScroll from './SitePreviewScroll';
const ParticlesBackground = lazy(() => import('./ParticlesBackground'));


const CountUpStat = ({ number, color, inView }) => {
  const [display, setDisplay] = useState('0');
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    let target, suffix, prefix = '';
    if (number === '24/7') {
      target = 24;
      suffix = '/7';
    } else if (number.endsWith('%')) {
      target = parseInt(number);
      suffix = '%';
    } else if (number.endsWith('+')) {
      target = parseInt(number);
      suffix = '+';
    } else {
      target = parseInt(number);
      suffix = '';
    }

    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      setDisplay(`${prefix}${current}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, number]);

  return (
    <div className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent mb-1 sm:mb-2`}>
      {display}
    </div>
  );
};

const StatsSection = () => {
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const stats = [
    { icon: Briefcase, number: '150+', label: 'Projects Delivered', color: 'from-blue-400 to-purple-400' },
    { icon: Users, number: '60+', label: 'Happy Clients', color: 'from-purple-400 to-pink-400' },
    { icon: Award, number: '99%', label: 'Client Satisfaction', color: 'from-pink-400 to-red-400' },
    { icon: Sparkles, number: '24/7', label: 'Support Available', color: 'from-blue-400 to-cyan-400' }
  ];

  return (
    <div className="relative z-10 -mt-1">
      <div className="bg-gradient-to-r from-blue-950/90 via-purple-950/80 to-indigo-950/90 backdrop-blur-xl border-t border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <motion.div
            ref={statsRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="flex justify-center mb-2 sm:mb-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                    <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                  </div>
                </div>
                <CountUpStat number={stat.number} color={stat.color} inView={statsInView} />
                <div className="text-xs sm:text-sm text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const HeroNew = ({ portfolioData }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  // Track hero presence (separate from triggerOnce content reveal) so the
  // particle simulation can be unmounted when the hero scrolls off — it
  // otherwise keeps consuming CPU during the entire page scroll.
  const { ref: heroVisibleRef, inView: heroVisible } = useInView({
    triggerOnce: false,
    threshold: 0,
  });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Particles are desktop-only — saves ~1.8MB JS + continuous CPU on mobile
    setIsDesktop(window.innerWidth >= 768);
  }, []);

  const showParticles = isDesktop && heroVisible;
  const setRefs = (node) => {
    ref(node);
    heroVisibleRef(node);
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.8 + i * 0.15,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <>
    <section ref={setRefs} className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 pb-16 sm:pb-24 px-3 sm:px-4 overflow-hidden">
      {/* Full cover background image — priority load, Next.js optimized */}
      <Image
        src="/images/12.webp"
        fill
        priority
        quality={75}
        alt=""
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Particle background — desktop only */}
      {showParticles && (
        <Suspense fallback={null}>
          <ParticlesBackground />
        </Suspense>
      )}

      {/* Animated gradient mesh background - CSS animations instead of Framer Motion */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] rounded-full animate-mesh-float-1"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            top: '10%',
            left: '10%',
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] rounded-full animate-mesh-float-2"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            bottom: '10%',
            right: '10%',
          }}
        />
      </div>

      {/* Hero content */}
      <div className="container mx-auto relative z-10 px-2 sm:px-0">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left">
          {/* Main heading */}
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-black mb-4 sm:mb-6 md:mb-8 leading-[1.15] sm:leading-[1.2]">
            {/* "Building" - bounce drop */}
            <span className="block" style={{ perspective: '800px' }}>
              {'Building'.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block text-white"
                  initial={{
                    opacity: 0,
                    y: -120,
                    rotateX: -90,
                    scale: 0.3,
                  }}
                  animate={inView ? {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    scale: 1,
                  } : {}}
                  transition={{
                    delay: 0.05 + i * 0.08,
                    duration: 0.7,
                    type: 'spring',
                    stiffness: 150,
                    damping: 12,
                  }}
                  style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            {/* "Digital Brilliance" - spin in */}
            <span className="block mt-1 sm:mt-2" style={{ perspective: '1000px' }}>
              {(() => {
                const text = 'Digital Brilliance';
                const total = text.length - 1;
                return text.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  initial={{
                    opacity: 0,
                    rotateY: 180,
                    rotateX: 90,
                    scale: 0,
                  }}
                  animate={inView ? {
                    opacity: 1,
                    rotateY: 0,
                    rotateX: 0,
                    scale: 1,
                  } : {}}
                  transition={{
                    delay: 0.3 + i * 0.05,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    display: 'inline-block',
                    transformStyle: 'preserve-3d',
                    backgroundSize: '100vw',
                    backgroundPosition: `${(i / total) * 100}% 0`,
                    paddingBottom: '0.15em',
                  }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
                ));
              })()}
            </span>
            {/* Typewriter reveal for "That Reshapes" */}
            <span className="block mt-1 sm:mt-2 text-white">
              {'That Reshapes'.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, width: 0 }}
                  animate={inView ? { opacity: 1, width: 'auto' } : {}}
                  transition={{
                    delay: 1.2 + i * 0.07,
                    duration: 0.01,
                  }}
                  style={{ display: 'inline-block', overflow: 'hidden', whiteSpace: 'pre' }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
              {/* Cursor after "That Reshapes" - visible then hides */}
              <motion.span
                className="inline-block w-[2px] sm:w-[3px] bg-blue-400 ml-0.5 sm:ml-1"
                style={{ height: '0.85em', verticalAlign: 'baseline' }}
                initial={{ opacity: 0 }}
                animate={inView ? {
                  opacity: [0, 0, 1, 1, 1, 1, 0],
                } : {}}
                transition={{
                  delay: 1.2,
                  duration: 1.6,
                  times: [0, 0.05, 0.06, 0.5, 0.9, 0.95, 1],
                }}
              />
            </span>
            {/* Typewriter reveal for "Industries" */}
            <span className="block mt-1 sm:mt-2 text-white">
              {'Industries'.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, width: 0 }}
                  animate={inView ? { opacity: 1, width: 'auto' } : {}}
                  transition={{
                    delay: 2.3 + i * 0.07,
                    duration: 0.01,
                  }}
                  style={{ display: 'inline-block', overflow: 'hidden', whiteSpace: 'pre' }}
                >
                  {letter}
                </motion.span>
              ))}
              {/* Blinking cursor after "Industries" - stays and blinks */}
              <motion.span
                className="inline-block w-[2px] sm:w-[3px] bg-blue-400 ml-0.5 sm:ml-1"
                style={{ height: '0.85em', verticalAlign: 'baseline' }}
                initial={{ opacity: 0 }}
                animate={inView ? {
                  opacity: [0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
                } : {}}
                transition={{
                  delay: 2.3,
                  duration: 4,
                  repeat: 0,
                }}
              />
            </span>
          </h1>

          {/* Subheading */}
          <motion.p
            className="text-base sm:text-xl md:text-2xl bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent font-medium mb-4 sm:mb-6 max-w-3xl mx-auto leading-relaxed px-2 sm:px-0"
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Turning ambitious ideas into scalable software and web experiences */}
          </motion.p>

          {/* Think It. Do It. Win It. - with spinning animation */}
          <div className="mb-6 sm:mb-8 mt-1 sm:mt-2 flex justify-center lg:justify-start items-center gap-2 sm:gap-4 flex-wrap">
            {['Think It.', 'Do It.', 'Win It.'].map((word, i) => (
              <motion.span
                key={i}
                className="text-lg sm:text-xl md:text-2xl font-bold text-blue-400 inline-block"
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{
                  delay: 1.8 + i * 0.3,
                  duration: 0.8,
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                }}
                whileHover={{
                  rotate: [0, -10, 10, -10, 0],
                  scale: 1.2,
                  transition: { duration: 0.5 },
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-center mb-6 sm:mb-10 px-4 sm:px-0"
            custom={3}
            variants={textVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-xl shadow-2xl shadow-blue-500/25 group relative overflow-hidden"
                asChild
              >
                <a
                  href="#cta-section"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('cta-section');
                    if (el) {
                      const offset = 210;
                      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }}
                  className="relative z-10"
                >
                  <span className="relative z-10">Start Your Project</span>
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              {/* <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-blue-500/50 hover:border-blue-500 hover:bg-blue-500/10 text-white text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-xl backdrop-blur-sm"
              >
                <Download className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Download Portfolio
              </Button> */}
            </motion.div>
          </motion.div>

          </div>

          {/* Right side - Site Preview — floats naturally within hero */}
          <div className="hidden lg:flex flex-shrink-0 w-[380px] xl:w-[420px] items-center self-stretch">
            <SitePreviewScroll portfolioData={portfolioData} loading={portfolioData?.loading} />
          </div>

        </div>
      </div>

      {/* Scroll indicator - CSS animation instead of Framer Motion */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 animate-scroll-bounce">
        {/* <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-blue-500/50 rounded-full flex justify-center pt-1.5 sm:pt-2">
          <motion.div
            className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-blue-400 rounded-full"
            animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div> */}
      </div>
    </section>

    {/* Stats - below hero with gradient background */}
    <StatsSection />

    </>
  );
};

export default HeroNew;
