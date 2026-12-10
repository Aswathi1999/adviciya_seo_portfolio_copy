"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Lightbulb, Rocket, Trophy, BarChart3, Sparkles,
  Code2, Cpu, Globe, Smartphone, Search, Palette, Database, Layers
} from "lucide-react";
import { processSteps } from "../../data/mock";

// Direct icon map instead of import * as LucideIcons
const iconMap = {
  Lightbulb, Rocket, Trophy, BarChart3, Sparkles,
  Code2, Cpu, Globe, Smartphone, Search, Palette, Database, Layers
};

const stepThemes = [
  {
    gradient: "from-amber-500 to-orange-500",
    text: "text-amber-600",
    border: "border-amber-200",
    shadow: "shadow-amber-200/40",
  },
  {
    gradient: "from-blue-500 to-indigo-600",
    text: "text-blue-600",
    border: "border-blue-200",
    shadow: "shadow-blue-200/40",
  },
  {
    gradient: "from-emerald-500 to-teal-500",
    text: "text-emerald-600",
    border: "border-emerald-200",
    shadow: "shadow-emerald-200/40",
  },
  {
    gradient: "from-purple-500 to-pink-500",
    text: "text-purple-600",
    border: "border-purple-200",
    shadow: "shadow-purple-200/40",
  },
];

/* Floating tech icon config - rendered with CSS animations instead of Framer Motion */
const floatingIcons = [
  { icon: "Code2", x: "5%", y: "20%", size: 32, dur: 22, dx: 120, dy: -30 },
  { icon: "Cpu", x: "85%", y: "15%", size: 28, dur: 26, dx: -100, dy: -25 },
  { icon: "Globe", x: "15%", y: "70%", size: 34, dur: 20, dx: 90, dy: -35 },
  { icon: "Smartphone", x: "75%", y: "60%", size: 26, dur: 24, dx: -80, dy: -20 },
  { icon: "Search", x: "45%", y: "85%", size: 30, dur: 28, dx: 70, dy: -15 },
  { icon: "Palette", x: "60%", y: "25%", size: 24, dur: 18, dx: -60, dy: -30 },
  { icon: "Database", x: "30%", y: "40%", size: 28, dur: 21, dx: 100, dy: -25 },
  { icon: "Layers", x: "90%", y: "45%", size: 26, dur: 25, dx: -110, dy: -20 },
];

/* Flying code brackets config */
const codeBrackets = [
  "{ }", "< />", "( )", "[ ]", "=>", "&&", "# #", "{ }", "< />", "( )",
];

const ProcessSnapshot = () => {
  return (
    <section
      className="pt-4 pb-10 px-4 relative overflow-hidden"
      id="process-section"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Light gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-white to-blue-50/40" />

      {/* Flying code brackets - CSS animations instead of Framer Motion */}
      {codeBrackets.map((code, i) => (
        <span
          key={`code-${i}`}
          className="absolute text-gray-400/40 font-mono font-black pointer-events-none select-none"
          style={{
            fontSize: `${20 + (i % 4) * 10}px`,
            left: `${5 + i * 9.5}%`,
            top: "110%",
            animation: `${i % 2 === 0 ? 'fly-up' : 'fly-up-reverse'} ${18 + i * 2}s linear ${i * 1.8}s infinite`,
          }}
        >
          {code}
        </span>
      ))}

      {/* Floating tech icons - CSS animations instead of Framer Motion */}
      {floatingIcons.map((item, i) => {
        const IconComp = iconMap[item.icon];
        return (
          <div
            key={`fly-${i}`}
            className="absolute text-gray-400/30 pointer-events-none"
            style={{
              left: item.x,
              top: item.y,
              '--drift-x': `${item.dx}px`,
              '--drift-y': `${item.dy}px`,
              '--drift-r': `${i % 2 === 0 ? 20 : -20}deg`,
              animation: `drift-icon ${item.dur}s ease-in-out infinite`,
            }}
          >
            {IconComp && (
              <IconComp style={{ width: item.size, height: item.size }} />
            )}
          </div>
        );
      })}

      {/* Animated gradient blobs - CSS animations instead of Framer Motion.
          Blur radius reduced from 100px → 60px and explicit GPU layer hint
          (translateZ) so the rasterized blob can be reused across animation
          frames instead of re-rastering during scroll. */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-300/50 blur-[60px] animate-float-slow"
        style={{ transform: 'translate3d(0,0,0)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-300/40 blur-[60px] animate-float-slow-reverse"
        style={{ transform: 'translate3d(0,0,0)' }}
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-purple-200/40 blur-[60px] animate-float-slow-center"
      />


      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto relative z-10 max-w-6xl">
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2.5 mb-0" />

          <h2
            className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 text-gray-900"
            style={{ lineHeight: 1.1 }}
          >
            How We{" "}
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Build Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Think It. Do It. Win It.
          </p>

          <motion.div
            className="mx-auto mt-3 h-1 w-44 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          />
        </motion.div>

        {/* Desktop: Horizontal connected steps */}
        <div className="hidden lg:block mb-10">
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting line track */}
            <div className="absolute top-[4rem] left-[10%] right-[10%] h-[3px] bg-gray-200 z-0 rounded-full" />
            {/* Animated gradient fill */}
            <motion.div
              className="absolute top-[4rem] left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-amber-400 via-blue-400 via-emerald-400 to-purple-400 z-[1] rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 2.5,
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "left" }}
            />

            <div className="grid grid-cols-4 gap-6 relative z-10">
              {processSteps.map((step, index) => {
                const Icon = iconMap[step.icon];
                const theme = stepThemes[index];

                return (
                  <motion.div
                    key={step.id}
                    className="flex flex-col items-center text-center group"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.4 + index * 0.3,
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {/* Circle node */}
                    <div
                      className={`w-[8rem] h-[8rem] rounded-full bg-white border-[3px] ${theme.border} flex items-center justify-center mb-8 relative group-hover:scale-105 transition-all duration-500 shadow-xl ${theme.shadow}`}
                    >
                      {/* Inner gradient */}
                      <div
                        className={`w-[4.5rem] h-[4.5rem] rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg`}
                      >
                        {Icon && <Icon className="w-8 h-8 text-white" />}
                      </div>

                      {/* Step badge */}
                      <div
                        className={`absolute -top-2 -right-2 w-9 h-9 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg ring-[3px] ring-white`}
                      >
                        <span className="text-sm font-black text-white">
                          {step.id}
                        </span>
                      </div>

                      {/* Glow on hover */}
                      <div
                        className={`absolute inset-0 rounded-full bg-gradient-to-br ${theme.gradient} opacity-0 group-hover:opacity-15 blur-xl transition-opacity duration-500 -z-10`}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors duration-300">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-base text-gray-500 leading-relaxed max-w-[220px] mx-auto group-hover:text-gray-600 transition-colors duration-300">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet: Vertical timeline */}
        <div className="lg:hidden mb-20 relative">
          {/* Vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-[3px] bg-gray-200 rounded-full" />
          <motion.div
            className="absolute left-7 top-0 w-[3px] bg-gradient-to-b from-amber-400 via-blue-400 via-emerald-400 to-purple-400 rounded-full"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />

          <div className="space-y-6">
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon];
              const theme = stepThemes[index];

              return (
                <motion.div
                  key={step.id}
                  className="relative flex gap-5 pl-2"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                >
                  {/* Node */}
                  <div className="relative z-10 shrink-0">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-xl ring-[3px] ring-white`}
                    >
                      {Icon && <Icon className="w-6 h-6 text-white" />}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`flex-1 bg-white rounded-2xl border ${theme.border} p-6 shadow-lg ${theme.shadow}`}
                  >
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${theme.text}`}
                    >
                      Step {String(step.id).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-base text-gray-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* AI Tools */}
        <motion.div
          className="text-center max-w-3xl mx-auto p-8 rounded-2xl bg-white border border-gray-100 shadow-xl shadow-gray-200/40 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-2xl" />
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">
              AI-Powered
            </span>
          </div>
          <p className="text-gray-500 text-base leading-relaxed">
            We also leverage AI tools like{" "}
            <span className="text-blue-600 font-semibold">ReviuAI</span>,{" "}
            <span className="text-blue-600 font-semibold">LeadPoppers</span>,
            and internal audit engines to keep your digital footprint healthy
            and growing.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSnapshot;
