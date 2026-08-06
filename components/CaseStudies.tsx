"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

interface CaseStudy {
  client: string;
  role: string;
  duration: string;
  domain: string;
  liveUrl?: string;
  problem: string;
  built: string[];
  stack: string[];
  results: { number: string; label: string }[];
  testimonial?: Testimonial;
  imageSrc: string;
  imageAlt: string;
}

const caseStudies: CaseStudy[] = [
  {
    client: "Scaling Regional Reach with Programmatic SEO — Maa Ambulance Service",
    role: "Solo Developer — Frontend & Technical SEO",
    duration: "[Delivered in 3 weeks]",
    domain: "maambulanceservice.com",
    liveUrl: "https://maambulanceservice.com",
    problem:
      "The client needed to rapidly capture high-intent emergency search traffic across multiple cities without inflating their paid advertising budget. They required a scalable, zero-latency web infrastructure to outrank established local competitors.",
    built: [
      "Zero-Latency Architecture: Engineered an SSG infrastructure to ensure immediate page loads, capturing urgent, high-intent traffic before competitors.",
      "Scalable Programmatic SEO: Designed a dynamic, multi-city site architecture that maximizes Google's crawl budget, allowing rapid deployment of new service areas.",
      "Advanced Search Visibility: Implemented complex JSON-LD schema markup to dominate local search algorithms and secure rich snippets in Google results.",
      "Enterprise-Grade Performance: Delivered perfect sub-second Core Web Vitals, dramatically lowering bounce rates and increasing lead conversion.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    results: [
      { number: "[280+]", label: "Targeted Monthly Visitors" },
      { number: "[12k+]", label: "Search Impressions" },
      { number: "[150+]", label: "City-Specific Pages Deployed" },
    ],
    // testimonial: {
    //   quote: "[Add a real quote from the client once you have one — this block only renders when present.]",
    //   author: "[Name]",
    //   role: "[Title, Maa Ambulance Service]",
    // },
    imageSrc: "/GSC-result-maa.png",
    imageAlt: "Google Search Console performance graph for Maa Ambulance Service",
  },
  {
    client: "Automating Localized Lead Generation — Jyoti Ambulance Services",
    role: "Solo Developer — Frontend & Technical SEO",
    duration: "[Delivered in 2 weeks]",
    domain: "jyotiambulance.in",
    liveUrl: "https://jyotiambulance.in",
    problem:
      "The client needed to capture high-intent local search traffic across multiple cities without the excessive overhead of manually managing and updating individual location pages.",
    built: [
      "Dynamic Page Architecture: Engineered a programmatic structure deploying 60+ city-specific landing pages automatically based on geographic datasets.",
      "Strategic Authority Distribution: Implemented siloed internal linking to efficiently distribute domain authority across local hubs.",
      "Advanced Semantic Markup: Integrated specialized JSON-LD schemas (EmergencyService, FAQPage) to capture rich snippets.",
      "Automated Indexing Pipeline: Built an automated sitemap generation strategy for proactive and rapid search engine indexing.",
    ],
    stack: ["Next.js", "TypeScript", "Programmatic SEO", "SSG"],
    results: [
      { number: "[550+]", label: "Clicks (3 Months)" },
      { number: "[31.7k+]", label: "Total Impressions" },
      { number: "[~7.0]", label: "Average Position" },
    ],
    imageSrc: "/GSC-result-jyoti.png",
    imageAlt: "Google Search Console performance graph for Jyoti Ambulance Services",
  },
];

const CaseStudiesSection = () => {
  return (
    <section
      id="case-studies"
      className="bg-[#F7F6F2] dark:bg-[#0E1116] py-24 border-t border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <h2 className="text-2xl font-semibold text-[#1B1F24] dark:text-white font-space-grotesk tracking-tight mb-3">
            SEO Case Studies
          </h2>
          <p className="text-[#4B5563] dark:text-[#9CA3AF] text-sm font-inter leading-relaxed">
            Live client dashboards, not staged graphics. Every screenshot below
            links to the site it came from.
          </p>
        </div>

        <div className="flex flex-col gap-24">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col lg:flex-row gap-12 items-start"
            >
              {/* Left Column: Screenshot with browser chrome */}
              <div className="w-full lg:w-1/2 flex flex-col">
                <div className="rounded-t-md border border-b-0 border-[#DEDBD2] dark:border-[#2A2F36] bg-[#EFEDE6] dark:bg-[#161A20] px-4 py-2.5 flex items-center gap-2">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DEDBD2] dark:bg-[#2A2F36]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DEDBD2] dark:bg-[#2A2F36]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DEDBD2] dark:bg-[#2A2F36]" />
                  </div>
                  <span className="ml-2 text-[11px] font-mono text-[#4B5563] dark:text-[#808693] truncate">
                    search.google.com/search-console — {study.domain}
                  </span>
                </div>

                <div className="relative w-full rounded-b-md border border-[#DEDBD2] dark:border-[#2A2F36] overflow-hidden bg-[#EFEDE6] dark:bg-[#161A20] aspect-[16/10] shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                <div className="inset-0 flex justify-center items-center absolute z-50 dark:bg-[#20252D]/20"></div>
                  <Image
                    src={study.imageSrc}
                    alt={study.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {study.liveUrl && (
                  <Link
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-inter font-medium text-[#14B8A6] hover:text-[#0D9488] transition-colors w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2 rounded-sm"
                  >
                    Visit live site
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                )}
              </div>

              {/* Right Column: Content & Metrics */}
              <div className="w-full lg:w-1/2 flex flex-col pt-1">
                <h3 className="text-2xl font-semibold text-[#1B1F24] dark:text-white mb-2 font-space-grotesk leading-snug tracking-tight">
                  {study.client}
                </h3>

                <p className="text-[13px] font-mono text-[#4B5563] dark:text-[#808693] mb-6">
                  {study.role} · {study.duration}
                </p>

                <p className="text-[#4B5563] dark:text-[#9CA3AF] text-base leading-relaxed font-inter mb-8">
                  <span className="font-semibold text-[#1B1F24] dark:text-white">Challenge: </span>
                  {study.problem}
                </p>

                <div className="mb-8">
                  <span className="font-semibold text-[#1B1F24] dark:text-white font-inter text-sm block mb-4">
                    What I built:
                  </span>
                  <ul className="space-y-4">
                    {study.built.map((item, i) => {
                      const [lead, ...rest] = item.split(":");
                      const description = rest.join(":");
                      const hasColon = rest.length > 0;

                      return (
                        <li
                          key={i}
                          className="flex items-start text-[#4B5563] dark:text-[#9CA3AF] text-sm font-inter leading-relaxed"
                        >
                          <span className="text-[#14B8A6] mr-3 mt-[2px] opacity-80 flex-shrink-0">▹</span>
                          <span>
                            {hasColon ? (
                              <>
                                <strong className="font-semibold text-[#1B1F24] dark:text-[#E5E7EB]">
                                  {lead}:
                                </strong>
                                {description}
                              </>
                            ) : (
                              item
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Tech Stack Row */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {study.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-full border border-[#DEDBD2] dark:border-[#2A2F36] text-[#4B5563] dark:text-[#9CA3AF] bg-[#F7F6F2] dark:bg-[#161A20]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Results Row */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#DEDBD2] dark:border-[#2A2F36]">
                  {study.results.map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-xl md:text-2xl font-mono font-medium text-[#14B8A6] mb-1.5 tracking-tight tabular-nums">
                        {stat.number}
                      </span>
                      <span className="text-[13px] text-[#4B5563] dark:text-[#808693] font-inter leading-snug">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Testimonial — only renders when real quote is added above */}
                {study.testimonial && (
                  <blockquote className="mt-8 pl-4 border-l-2 border-[#14B8A6]">
                    <p className="text-[#1B1F24] dark:text-[#E5E7EB] text-sm font-inter italic leading-relaxed mb-2">
                      "{study.testimonial.quote}"
                    </p>
                    <footer className="text-[13px] text-[#4B5563] dark:text-[#808693] font-inter">
                      — {study.testimonial.author}, {study.testimonial.role}
                    </footer>
                  </blockquote>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section-level CTA */}
        <div className="mt-20 pt-12 border-t border-[#DEDBD2] dark:border-[#2A2F36] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-[#1B1F24] dark:text-white text-lg font-space-grotesk tracking-tight">
            Want results like this for your business?
          </p>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#14B8A6] text-[#0B1220] text-sm font-semibold font-inter hover:bg-[#0D9488] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2"
          >
            Let's talk
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;