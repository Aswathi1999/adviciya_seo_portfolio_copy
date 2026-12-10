"use client";
import { SectionLine } from "@/components/animations/SectionLine";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { RevealText } from "@/components/animations/RevealText";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Magnetic } from "@/components/animations/Magnetic";
import { BannerWall } from "@/components/animations/BannerWall";
import { useParallax } from "@/hooks/useParallax";
import { EASE } from "@/lib/animations";

export function ContactSection() {
  const section = useRef<HTMLElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  useParallax(disc, 120, section);
  const { email, phone, location } = site.contact;

  return (
    <section ref={section} id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-void py-16 md:py-24">
      <AmbientBackdrop seed={2} ring />
      <SectionLine />
      {/* wall of real project banners: the closing image of the page */}
      <div aria-hidden className="pointer-events-none absolute -right-[10vw] top-[4%] -z-10 w-[min(78vw,26rem)] opacity-25 sm:right-[2vw] md:opacity-100 lg:right-[3vw] lg:top-1/2 lg:-translate-y-1/2 lg:w-[min(40vw,36rem)]">
        <div ref={disc}>
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: EASE }}
          >
            <BannerWall />
          </motion.div>
        </div>
      </div>

      <div className="wrap">
        <h2 id="contact-title" className="display display-lg max-w-[14ch]">
          <RevealText lines={["READY TO BE", "THE NEXT", "SUCCESS STORY?"]} />
        </h2>
        <motion.span
          aria-hidden
          className="mt-8 block h-[3px] w-24 origin-left bg-signal"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
        />
        <ScrollReveal delay={0.25}>
          <p className="mt-6 max-w-md text-lg text-white/80">Let&rsquo;s build a stronger search presence for your business.</p>
        </ScrollReveal>

        <ScrollReveal delay={0.35} className="mt-12">
          <Magnetic strength={0.22}><a
            href={`mailto:${email}?subject=${encodeURIComponent("SEO enquiry")}`}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-white px-9 py-5 text-sm font-bold uppercase tracking-[0.12em] text-void transition-colors duration-500 hover:text-white"
          >
            <span aria-hidden className="absolute inset-0 translate-y-[101%] bg-void transition-transform duration-500 ease-expo group-hover:translate-y-0" />
            <span className="relative">Start a Conversation</span>
            <ArrowUpRight aria-hidden className="relative size-5 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a></Magnetic>
        </ScrollReveal>

        <ScrollReveal delay={0.45} className="mt-20">
          <ul className="flex flex-col gap-4 text-white/85 sm:flex-row sm:flex-wrap sm:gap-x-12 lg:max-w-[40rem]">
            <li>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                <Mail aria-hidden className="size-4 text-signal" /> {email}
              </a>
            </li>
            <li>
              <a href={site.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 transition-colors hover:text-white">
                <Globe aria-hidden className="size-4 text-signal" /> {site.url.replace("https://", "")}
              </a>
            </li>
            {phone && (
              <li>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                  <Phone aria-hidden className="size-4 text-signal" /> {phone}
                </a>
              </li>
            )}
            {location && (
              <li className="inline-flex items-center gap-3">
                <MapPin aria-hidden className="size-4 text-signal" /> {location}
              </li>
            )}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
