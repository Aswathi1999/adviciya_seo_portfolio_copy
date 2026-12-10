'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Linkedin, Instagram, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';

const scrollToSection = (e, href) => {
  if (href.startsWith('#') && href !== '#') {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 150;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  }
};

const Footer = () => {
  const footerLinks = [
    {
      title: 'Services',
      links: [
        { name: 'Software Development', href: '#featured-section' },
        { name: 'Web Development', href: '#websites-section' },
        { name: 'Mobile Apps', href: '#apps-section' },
        { name: 'SEO + AEO', href: '#seo-section' },
        { name: 'QA & Automation', href: '#automation-section' }
      ]
    },
    {
      title: 'Digital Marketing',
      links: [
        { name: 'Google Ads', href: 'https://www.adviciya.com/services/performance-marketing' },
        { name: 'Meta Ads (Facebook/Instagram)', href: '#seo-section' },
        { name: 'LinkedIn Ads', href: '#seo-section' },
        { name: 'TikTok & Snapchat Ads', href: '#seo-section' },
        { name: 'Amazon & E-commerce Ads', href: '#seo-section' },
        { name: 'Twitter/X Ads', href: '#seo-section' },
        { name: 'Reddit & Quora Ads', href: '#seo-section' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: 'https://www.adviciya.com' },
        { name: 'Our Work', href: '#featured-section' },
        { name: 'Blog', href: 'https://www.adviciya.com/blogs' },
        { name: 'Testimonials', href: 'https://www.adviciya.com/testimonials' },
        { name: 'Contact', href: 'https://www.adviciya.com/contact-us' }
      ]
    },
    {
      title: 'Products',
      links: [
        { name: 'ReviuAI', href: 'https://reviuai.com/' },
        { name: 'NxtGen Cards', href: 'https://digi.adviciya.com/' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/adviciya', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/adviciya.solutions/', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/adviciya/posts/?feedView=all', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative border-t border-border/50 bg-background/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="/" className="inline-block mb-4 hover:scale-[1.05] transition-transform">
              <img
                src="/images/adviciya logo 11 1.svg"
                alt="Adviciya"
                className="h-10 w-auto"
              />
            </a>
            <p className="text-foreground/80 mb-2 leading-relaxed max-w-sm">
              Digital Transformation Company in Kochi, India & UAE.
            </p>
            <p className="text-sm text-foreground/80 mb-4 leading-relaxed max-w-sm">
              Crafting digital solutions, setting benchmarks.{' '}
              <span className="whitespace-nowrap">Think It. Do It. Win It.</span>
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-4">
              <a
                href="mailto:dm@adviciya.com"
                className="flex items-center gap-3 text-sm text-foreground/80 hover:text-foreground transition-colors group"
              >
                <Mail className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform shrink-0" />
                dm@adviciya.com
              </a>
              <a
                href="tel:+917736677715"
                className="flex items-center gap-3 text-sm text-foreground/80 hover:text-foreground transition-colors group"
              >
                <Phone className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform shrink-0" />
                +91 77366 77715
              </a>
              <div className="flex items-center gap-3 text-sm text-foreground/80">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                Kochi, India & UAE
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 flex items-center justify-center hover:border-blue-500/50 transition-all hover:scale-110 hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns — Services, Digital Marketing, Company spread evenly, Products flush right */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-6 sm:gap-4">
              {footerLinks.map((section, index) => {
                // Services=3cols, Digital Marketing=4cols, Company=3cols, Products=2cols (pushed right)
                const colSpan = index === 1 ? 'sm:col-span-4' : index === 3 ? 'sm:col-span-2 sm:pl-2' : 'sm:col-span-3';
                // Mobile: pair Services+Company (row1) and Digital Marketing+Products (row2) to avoid height imbalance
                const mobileOrder = ['order-1 sm:order-1', 'order-3 sm:order-2', 'order-2 sm:order-3', 'order-4 sm:order-4'][index];
                return (
                  <div key={index} className={`${colSpan} ${mobileOrder}`}>
                    <h4 className="font-bold sm:font-semibold mb-4 text-sm uppercase tracking-widest sm:tracking-wider bg-gradient-to-r from-blue-400 to-purple-400 sm:bg-none bg-clip-text sm:bg-clip-border text-transparent sm:text-foreground/90 pb-1.5 sm:pb-0 border-b border-blue-500/30 sm:border-b-0 w-fit sm:w-auto">{section.title}</h4>
                    <ul className="space-y-2">
                      {section.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <a
                            href={link.href}
                            target={link.href.startsWith('http') ? '_blank' : undefined}
                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="text-foreground/80 hover:text-foreground transition-colors text-base inline-flex items-center gap-1 group"
                          >
                            {link.name}
                            {link.href.startsWith('http') && (
                              <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/50 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-foreground/80">
              © {new Date().getFullYear()}  Adviciya Solutions Pvt Ltd. All rights reserved.
            </p>
            <div className="flex gap-6 items-center">
              {/* <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Cookie Policy
              </a> */}
              {/* Hidden admin link */}
              <Link
                href="/admin/login"
                className="text-xs text-muted-foreground/30 hover:text-muted-foreground transition-colors"
                aria-label="Admin"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
