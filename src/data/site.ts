// Single place for brand + contact configuration. Replace placeholders when real details are supplied.
export const site = {
  name: "ADVICIYA",
  url: "https://www.adviciya.com", // parent website
  /** Official logo, copied unaltered from www.adviciya.com (transparent PNG: red mark, white wordmark). */
  logo: "/brand/adviciyalogo.png",
  description:
    "Adviciya's SEO portfolio: real projects, real search presence. Explore the search visibility we have helped brands build.",
  contact: {
    email: "info@adviciya.com",
    phone: "+91 77366 77715",
    location: "Kochi, Kerala (head office) · Dubai, UAE",
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/adviciya" },
    { label: "Instagram", href: "https://www.instagram.com/adviciya.solutions/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/linkedin.com-adviciya/" },
  ],
  nav: [
    { label: "Home", id: "home" },
    { label: "How It Works", id: "showcase" },
    { label: "Our Work", id: "work" },
    { label: "Insights", id: "insights" },
    { label: "Contact", id: "contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
