"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const CTABannerSection = () => {
  return (
    <section
      id="cta"
      className="bg-[#E8A33D]/10 py-24 border-t border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-4xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk mb-4">
            Let's build something that ranks.
          </h2>

          <p className="text-[#6B7078] text-lg font-inter mb-8">
            Partner with me to engineer a fast, scalable web presence that drives real local traffic.
          </p>

          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#contact"
                className="bg-[#E8A33D] hover:bg-[#D6922C] text-[#1B1F24] px-8 py-3.5 rounded-md font-medium transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B1F24] focus-visible:outline-offset-2"
              >
                Start a project
              </Link>

              <Link
                href="https://wa.me/918920878094"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#DEDBD2] dark:border-[#2A2F36] text-[#1B1F24] dark:text-[#EDEBE4] hover:bg-[#EFEDE6] dark:hover:bg-[#161A20] px-8 py-3.5 rounded-md font-medium transition-colors inline-flex items-center justify-center text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2"
              >
                Message on WhatsApp
              </Link>
            </div>

            {/* Only keep this if it's a commitment you'll actually honor */}
            <span className="text-xs font-mono text-[#6B7078]">
              Usually replies within 24 hours
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABannerSection;