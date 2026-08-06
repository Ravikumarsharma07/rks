"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  techStack: string[];
  achievements: string[];
  liveUrl: string;
  domain: string;
  imageSrc: string;
  imageAlt: string;
  isPlaceholder?: boolean; // set false once a real screenshot is uploaded
}

const primaryProjects: Project[] = [
  {
    title: "Emergency Care Ambulance Service",
    description:
      "Programmatic SEO web platform built to dominate local healthcare search queries across regions.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    achievements: [
      "Deployed 100+ dynamic, city-specific service pages",
      "Engineered programmatic schema (LocalBusiness, FAQPage)",
    ],
    liveUrl: "https://www.emergencycarambulance.in/",
    domain: "emergencycarambulance.in",
    imageSrc: "/emergency-care-website-image.png",
    imageAlt: "Website screenshot of Emergency Care Ambulance Service",
    isPlaceholder: false,
  },
  {
    title: "Maa Ambulance Services",
    description:
      "High-performance corporate website designed for lead generation and technical credibility.",
    techStack: ["Next.js","TypeScript", "Tailwind CSS"],
    achievements: [
      "Achieved 95+ Core Web Vitals across all landing pages",
      "Implemented SEO-optimized, indexable product catalogs",
    ],
    liveUrl: "https://www.maambulanceservice.com/",
    domain: "maaambulanceservices.com",
    imageSrc: "/maa-website-image.png",
    imageAlt: "Website screenshot of Maa Ambulance Services homepage",
    isPlaceholder: false,
  },
];

const secondaryProject: Project = {
  title: "HealMeal-AI",
  description: "AI-powered hospital food management system for automated patient diet design.",
  techStack: ["MERN Stack", "OpenAI API", "Tailwind"],
  achievements: [
    "Automated custom diet generation based on medical parameters",
    "Built secure, role-based dashboards for hospital administration",
  ],
  liveUrl: "https://heal-meal-ai.vercel.app/",
  domain: "heal-meal-ai.vercel.app",
  imageSrc: "/healmeal-ai-website-image.png",
  imageAlt: "Dashboard screenshot of HealMeal-AI",
  isPlaceholder: false,
};

const BrowserChrome = ({ domain }: { domain: string }) => (
  <div className="px-3 py-2 flex items-center gap-2 border-b border-[#DEDBD2] dark:border-[#2A2F36] bg-[#E5E3DB] dark:bg-[#1B2028]">
    <div className="flex gap-1.5" aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-[#DEDBD2] dark:bg-[#2A2F36]" />
      <span className="w-2 h-2 rounded-full bg-[#DEDBD2] dark:bg-[#2A2F36]" />
      <span className="w-2 h-2 rounded-full bg-[#DEDBD2] dark:bg-[#2A2F36]" />
    </div>
    <span className="ml-1 text-[10px] font-mono text-[#6B7078] truncate">{domain}</span>
  </div>
);

const LiveSiteLink = ({ url }: { url: string }) => (
  <Link
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-sm font-inter font-medium text-[#14B8A6] hover:text-[#0D9488] transition-colors w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2 rounded-sm"
  >
    Visit live site
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </Link>
);

const DevelopmentProjectsSection = () => {
  return (
    <section
      id="projects"
      className="bg-[#F7F6F2] dark:bg-[#0E1116] py-24 border-t border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-5xl">
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk">
            Development Projects
          </h2>
          <p className="text-[#6B7078] font-inter mt-2">
            Selected builds focusing on performance, architecture, and technical requirements.
          </p>
        </div>

        {/* Primary Projects: 2 Columns Desktop / 1 Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {primaryProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#EFEDE6] dark:bg-[#161A20] border border-[#DEDBD2] dark:border-[#2A2F36] rounded-sm overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              <BrowserChrome domain={project.domain} />

              <div className="relative w-full aspect-[16/9] bg-[#E5E3DB] dark:bg-[#20252D] border-b border-[#DEDBD2] dark:border-[#2A2F36]">
                <div className="inset-0 flex justify-center items-center absolute z-50 bg-[#E5E3DB]/30 dark:bg-[#20252D]/40"></div>
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                {project.isPlaceholder && (
                  <div className="absolute inset-0 flex items-center justify-center text-[#6B7078] font-mono text-xs bg-[#E5E3DB]/90 dark:bg-[#20252D]/90">
                    Screenshot coming soon
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-medium text-[#1B1F24] dark:text-[#EDEBE4] mb-2 font-space-grotesk">
                  {project.title}
                </h3>
                <p className="text-[#6B7078] text-sm leading-[1.6] font-inter mb-5">
                  {project.description}
                </p>

                <div className="mb-6">
                  <span className="font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-inter text-xs block mb-2 uppercase tracking-wider opacity-80">
                    Key Achievements
                  </span>
                  <ul className="space-y-1.5">
                    {project.achievements.map((item, i) => (
                      <li key={i} className="flex items-start text-[#6B7078] text-sm font-inter leading-[1.5]">
                        <span className="text-[#14B8A6] mr-2 opacity-70">▹</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-4 border-t border-[#DEDBD2] dark:border-[#2A2F36] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs text-[#1B1F24] dark:text-[#EDEBE4] bg-[#F7F6F2] dark:bg-[#0E1116] px-2 py-1 rounded-sm border border-[#DEDBD2] dark:border-[#2A2F36]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <LiveSiteLink url={project.liveUrl} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Project (HealMeal-AI): de-emphasized, constrained width */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:w-1/2 md:pr-4"
        >
          <div className="bg-[#EFEDE6] dark:bg-[#161A20] border border-[#DEDBD2] dark:border-[#2A2F36] rounded-sm overflow-hidden flex flex-col opacity-90 hover:opacity-100 transition-opacity">
            <BrowserChrome domain={secondaryProject.domain} />

            <div className="relative w-full aspect-[15/9] bg-[#E5E3DB] dark:bg-[#20252D] border-b border-[#DEDBD2] dark:border-[#2A2F36]">
                <div className="inset-0 flex justify-center items-center absolute z-50 bg-[#E5E3DB]/10 dark:bg-[#20252D]/30"></div>
              <Image
                src={secondaryProject.imageSrc}
                alt={secondaryProject.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              {secondaryProject.isPlaceholder && (
                <div className="absolute inset-0 flex items-center justify-center text-[#6B7078] font-mono text-xs bg-[#E5E3DB]/90 dark:bg-[#20252D]/90">
                  Screenshot coming soon
                </div>
              )}
            </div>

            <div className="p-5 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk">
                  {secondaryProject.title}
                </h3>
                <span className="font-mono text-[10px] text-[#6B7078] border border-[#DEDBD2] dark:border-[#2A2F36] px-1.5 py-0.5 rounded-sm">
                  Internal / Web App
                </span>
              </div>
              <p className="text-[#6B7078] text-sm leading-[1.5] font-inter mb-4">
                {secondaryProject.description}
              </p>

              <ul className="space-y-1 mb-4">
                {secondaryProject.achievements.map((item, i) => (
                  <li key={i} className="flex items-start text-[#6B7078] text-xs font-inter leading-[1.5]">
                    <span className="text-[#14B8A6] mr-2 opacity-70">▹</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#DEDBD2] dark:border-[#2A2F36] flex flex-wrap gap-1.5 mb-3">
                {secondaryProject.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="font-mono text-[10px] text-[#1B1F24] dark:text-[#EDEBE4] bg-[#F7F6F2] dark:bg-[#0E1116] px-1.5 py-0.5 rounded-sm border border-[#DEDBD2] dark:border-[#2A2F36]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <LiveSiteLink url={secondaryProject.liveUrl} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DevelopmentProjectsSection;