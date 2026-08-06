"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-[60vh] flex items-center bg-[#F7F6F2] dark:bg-[#0E1116] border-b border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-5xl pt-24 pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col md:flex-row items-start gap-8 md:gap-10"
        >
          {/* Small circular real photo */}
          <motion.div variants={item} className="flex-shrink-0 pt-1 md:pt-2">
            <Image
              src="/headshot-image.png"
              height={80}
              width={80}
              alt="Ravi Kr Sharma"
              className="h-20 w-20 object-cover rounded-full border border-[#DEDBD2] dark:border-[#2A2F36]"
              priority
            />
          </motion.div>

          <div className="flex flex-col max-w-3xl">
            {/* Status row: availability + location — immediate trust signal */}
            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5 text-sm"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DEDBD2] dark:border-[#2A2F36] bg-[#EFEDE6] dark:bg-[#161A20] px-3 py-1 text-xs font-inter font-medium text-[#1B1F24] dark:text-[#EDEBE4]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14B8A6] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#14B8A6]" />
                </span>
                {/* Confirm this is accurate before shipping */}
                Available for new projects
              </span>
              <span className="text-xs font-mono text-[#6B7078]">Based in India · Remote-friendly</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="text-3xl md:text-4xl lg:text-[44px] leading-[1.2] font-medium text-[#1B1F24] dark:text-[#EDEBE4] mb-4 tracking-tight font-space-grotesk"
            >
              Full-stack developer specializing in Next.js and technical SEO for service businesses.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={item}
              className="text-lg text-[#6B7078] mb-8 leading-[1.6] max-w-2xl font-inter"
            >
              Built the SEO architecture behind 100+ dynamic, city-specific ranking pages for healthcare service brands in India.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-4">
              <Link
                href="#case-studies"
                className="bg-[#14B8A6] hover:bg-[#109E8E] text-white px-6 py-3 rounded-md font-medium transition-colors inline-flex items-center justify-center text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2"
              >
                View case studies
              </Link>
              <Link
                href="#contact"
                className="bg-transparent border border-[#DEDBD2] dark:border-[#2A2F36] text-[#1B1F24] dark:text-[#EDEBE4] hover:bg-[#EFEDE6] dark:hover:bg-[#161A20] px-6 py-3 rounded-md font-medium transition-colors inline-flex items-center justify-center text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2"
              >
                Get in touch
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;