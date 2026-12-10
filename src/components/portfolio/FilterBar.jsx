'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  LayoutGrid, Globe, Smartphone, TrendingUp, Database, Zap, Code2, BookOpen
} from 'lucide-react';

const iconMap = {
  LayoutGrid, Globe, Smartphone, TrendingUp, Database, Zap, Code2, BookOpen
};

const FilterBar = ({ categories, activeFilter, onFilterChange }) => {
  const [isSticky, setIsSticky] = useState(false);
  const barRef = useRef(null);
  const scrollRef = useRef(null);
  const [barHeight, setBarHeight] = useState(0);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(false);

  useEffect(() => {
    if (barRef.current) {
      setBarHeight(barRef.current.offsetHeight);
    }
  }, []);

  // Check scroll position to show/hide fade indicators
  const updateFades = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeftFade(el.scrollLeft > 4);
    setShowRightFade(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    updateFades();
    window.addEventListener('resize', updateFades);
    return () => window.removeEventListener('resize', updateFades);
  }, []);

  // Scroll active button into view on mobile
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const activeBtn = el.querySelector('[data-active="true"]');
    if (activeBtn) {
      activeBtn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }, [activeFilter]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsSticky(window.scrollY > 700);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
    {/* Placeholder to prevent layout shift when bar goes fixed */}
    {isSticky && <div style={{ height: barHeight }} />}
    <div
      ref={barRef}
      className={`z-40 transition-all duration-300 ${
        isSticky ? 'fixed top-20 left-0 right-0 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg scroll-layer' : 'relative'
      }`}
      style={{
        opacity: 1,
        animation: 'fade-in-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.8s both',
      }}
    >
      <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
        <div className="relative">
          {/* Left fade indicator */}
          {showLeftFade && (
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background/90 to-transparent z-10 pointer-events-none sm:hidden" />
          )}
          {/* Right fade indicator */}
          {showRightFade && (
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background/90 to-transparent z-10 pointer-events-none sm:hidden" />
          )}
          <div
            ref={scrollRef}
            onScroll={updateFades}
            className="flex items-center md:justify-center gap-2 sm:gap-3 overflow-x-auto scrollbar-hide px-1"
          >
            {categories.map((category) => {
              const Icon = iconMap[category.icon];
              const isActive = activeFilter === category.id;

              return (
                <button
                  key={category.id}
                  data-active={isActive}
                  onClick={() => onFilterChange(category.id)}
                  className={`flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all whitespace-nowrap hover:scale-[1.05] active:scale-[0.95] text-xs sm:text-sm font-medium ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/25'
                      : 'bg-background/50 backdrop-blur-sm border-border/50 hover:border-blue-500/50 hover:bg-accent'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />}
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default FilterBar;
