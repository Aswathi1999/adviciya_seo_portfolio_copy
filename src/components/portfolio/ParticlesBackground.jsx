'use client';

import React, { useCallback, memo } from 'react';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const particleOptions = {
  background: { color: { value: 'transparent' } },
  fpsLimit: 30,
  interactivity: {
    events: {
      onHover: { enable: false },
      resize: { enable: true },
    },
  },
  particles: {
    color: { value: ['#3b82f6', '#8b5cf6', '#ec4899'] },
    links: {
      color: '#3b82f6',
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1,
    },
    move: {
      direction: 'none',
      enable: true,
      outModes: { default: 'bounce' },
      random: false,
      speed: 0.8,
      straight: false,
    },
    number: {
      density: { enable: true, area: 1200 },
      value: 40,
    },
    opacity: { value: 0.3 },
    shape: { type: 'circle' },
    size: { value: { min: 1, max: 3 } },
  },
  detectRetina: false,
};

const ParticlesBackground = memo(() => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={particleOptions}
      className="absolute inset-0 -z-10"
    />
  );
});

ParticlesBackground.displayName = 'ParticlesBackground';

export default ParticlesBackground;
