'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';
import { creativeProjects } from '../../data/mock';
import { Badge } from '../ui/badge';

const ReelWall = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="py-20 px-4 relative" id="videos-section">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Videos, Reels &{' '}
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Creatives
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stories that move, visuals that convert.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            High-impact social reels designed to stop the scroll. Brand stories crafted for attention, clarity, and conversion.
          </p>
        </motion.div>

        {/* Reel grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.05 }}
        >
          {creativeProjects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.reel}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-600/30 via-purple-600/30 to-orange-600/30" />
              
              {/* Content overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent p-4 flex flex-col justify-between">
                {/* Play icon */}
                <div className="flex justify-center items-center flex-1">
                  <motion.div
                    className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                    animate={hoveredId === project.id ? { scale: 1.2 } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Play className="w-8 h-8 text-white fill-white" />
                  </motion.div>
                </div>

                {/* Info */}
                <div>
                  <h4 className="font-bold text-white mb-1">{project.brand}</h4>
                  <p className="text-xs text-white/70 mb-2">{project.type}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 2).map((tag, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="text-xs bg-white/10 text-white border-white/20"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ReelWall;