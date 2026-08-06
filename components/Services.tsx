"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  {
    title: "Website development",
    description:
      "Next.js and React builds focused on Server-Side Generation (SSG/SSR) and performance-first architecture.",
    deliverable: "e.g., Core Web Vitals optimization",
    proofHref: "#case-studies",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
  },
  {
    title: "Technical SEO",
    description:
      "Comprehensive site architecture, structured data markup, and robust indexing strategies for search visibility.",
    deliverable: "e.g., JSON-LD schema integration",
    proofHref: "#case-studies",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    ),
  },
  {
    title: "Programmatic SEO",
    description:
      "Scaled location and city page systems backed by a highly optimized, automated internal linking architecture.",
    deliverable: "e.g., Silo internal linking",
    proofHref: "#case-studies",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="14" y="2" width="6" height="6" rx="1"></rect>
        <rect x="4" y="16" width="6" height="6" rx="1"></rect>
        <rect x="14" y="16" width="6" height="6" rx="1"></rect>
        <path d="M17 8v4"></path>
        <path d="M7 16v-2a2 2 0 0 1 2-2h8"></path>
      </svg>
    ),
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-[#F7F6F2] dark:bg-[#0E1116] py-24">
      <div className="container px-6 mx-auto max-w-5xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-2xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk mb-2">
            Services
          </h2>
          <p className="text-[#6B7078] font-inter text-sm">
            Each of these is backed by a live case study below — not a list of buzzwords.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#EFEDE6] dark:bg-[#161A20] p-8 flex flex-col h-full rounded-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="text-[#6B7078] group-hover:text-[#14B8A6] transition-colors duration-300 mb-6">
                {service.icon}
              </div>

              <h3 className="text-xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] mb-3 font-space-grotesk">
                {service.title}
              </h3>

              <p className="text-[#6B7078] text-base leading-[1.6] font-inter mb-8">
                {service.description}
              </p>

              <div className="mt-auto pt-4 border-t border-[#DEDBD2] dark:border-[#2A2F36] flex items-center justify-between gap-3">
                <span className="font-mono text-sm text-[#1B1F24] dark:text-[#EDEBE4] opacity-80">
                  {service.deliverable}
                </span>
                <Link
                  href={service.proofHref}
                  className="inline-flex items-center gap-1 text-xs font-inter font-medium text-[#14B8A6] hover:text-[#0D9488] transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2 rounded-sm"
                >
                  See it live
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;