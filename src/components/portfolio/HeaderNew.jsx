'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/button';

const HeaderNew = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const id = href.replace('#', '');
    setIsMobileMenuOpen(false);

    const scrollToEl = () => {
      const element = document.getElementById(id);
      if (!element) return false;
      const top = element.getBoundingClientRect().top + window.pageYOffset - 150;
      window.scrollTo({ top, behavior: 'smooth' });
      return true;
    };

    setTimeout(() => {
      if (scrollToEl()) return;
      // Target lives inside a next/dynamic chunk that hasn't rendered yet.
      // Nudge the viewport down so the chunk mounts, then retry until it lands.
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      let attempts = 0;
      const interval = setInterval(() => {
        attempts += 1;
        if (scrollToEl() || attempts > 30) clearInterval(interval);
      }, 100);
    }, 350);
  };

  const navLinks = [
    { name: 'Work', href: '#featured-section' },
    { name: 'Services', href: '#process-section' },
    { name: 'About', href: 'https://www.adviciya.com', external: true },
    { name: 'Contact', href: '#cta-section' }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 scroll-layer transition-all duration-300 ${
        isScrolled
          ? 'bg-black backdrop-blur-2xl border-b border-border/50 shadow-2xl'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Bright HD */}
          <a
            href="/"
            className="flex items-center gap-2 relative group hover:scale-[1.05] active:scale-[0.95] transition-transform"
          >
            <img
              src="/images/adviciya logo 11 1.svg"
              alt="Adviciya"
              className="h-10 w-auto"
            />
            <div
              className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={(e) => scrollToSection(e, link.href)}
                className="relative px-4 py-2 text-base font-medium text-foreground/80 hover:text-foreground hover:scale-[1.05] active:scale-[0.95] transition-all group"
              >
                {link.name}
                <span
                  className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block hover:scale-[1.05] active:scale-[0.95] transition-transform">
              <Button
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg shadow-lg shadow-blue-500/25"
                asChild
              >
                <a href="#cta-section" onClick={(e) => scrollToSection(e, '#cta-section')}>Start a Project</a>
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden rounded-lg hover:bg-accent"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-6 w-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-6 w-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-background/95 backdrop-blur-2xl border-t border-border/50"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="container mx-auto px-4 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="block text-xl font-medium text-foreground/80 hover:text-foreground py-2 transition-colors"
                  onClick={(e) => scrollToSection(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.name}
                </motion.a>
              ))}

            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default HeaderNew;