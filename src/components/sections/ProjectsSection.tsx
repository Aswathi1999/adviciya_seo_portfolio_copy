"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects as allProjects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { RevealText } from "@/components/animations/RevealText";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { stagger } from "@/lib/animations";

const HASH = "#project=";

export function ProjectsSection() {
  // featured projects lead; the rest keep their configured order
  const projects = useMemo(
    () => [...allProjects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)),
    [],
  );
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = useCallback(
    (i: number) => {
      setOpenIndex(i);
      history.replaceState(null, "", `${HASH}${projects[i].slug}`);
    },
    [projects],
  );
  const close = useCallback(() => {
    setOpenIndex(null);
    history.replaceState(null, "", "#work");
  }, []);

  // deep link: /#project=slug
  useEffect(() => {
    const slug = window.location.hash.startsWith(HASH) ? window.location.hash.slice(HASH.length) : null;
    const i = slug ? projects.findIndex((p) => p.slug === slug) : -1;
    if (i >= 0) setOpenIndex(i);
  }, [projects]);

  const [lead, ...rest] = projects;
  const pair = rest.slice(0, 2);
  const rows = rest.slice(2);
  const indexOf = (p: Project) => projects.indexOf(p);

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-void py-28 md:py-40">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 id="work-title" className="display display-lg md:col-span-8">
            <RevealText lines={["OUR WORK.", <span key="v" className="text-signal">THEIR VISIBILITY.</span>]} />
          </h2>
          <ScrollReveal className="md:col-span-4 md:pb-2" delay={0.2}>
            <p className="max-w-sm text-lg leading-relaxed text-mute">
              Real projects. Real search presence. A showcase of brands we&rsquo;ve helped position in the digital landscape.
            </p>
          </ScrollReveal>
        </div>

        <motion.ul variants={stagger(0.1)} className="mt-20 space-y-24 md:mt-28 md:space-y-32">
          {lead && <ProjectCard project={lead} index={indexOf(lead)} variant="featured" onOpen={(p) => open(indexOf(p))} />}

          {pair.length > 0 && (
            <li className="list-none">
              <ul className="grid gap-20 md:grid-cols-12 md:gap-x-12">
                {pair.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    index={indexOf(p)}
                    variant="standard"
                    onOpen={(pr) => open(indexOf(pr))}
                    className={i === 0 ? "md:col-span-6" : "md:col-span-5 md:col-start-8 md:mt-32"}
                  />
                ))}
              </ul>
            </li>
          )}

          {rows.length > 0 && (
            <li className="list-none">
              <ul className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
                {rows.map((p) => (
                  <ProjectCard key={p.id} project={p} index={indexOf(p)} variant="standard" onOpen={(pr) => open(indexOf(pr))} />
                ))}
              </ul>
            </li>
          )}
        </motion.ul>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <ProjectDetail projects={projects} index={openIndex} onClose={close} onNavigate={open} />
        )}
      </AnimatePresence>
    </section>
  );
}
