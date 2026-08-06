"use client";
import { motion } from "framer-motion";

const stack = ["Next.js", "React", "TypeScript", "Express.js", "Tailwind CSS"];
const focusAreas = ["Frontend Development", "Technical SEO", "Programmatic SEO"];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="bg-[#F7F6F2] dark:bg-[#0E1116] py-24 border-t border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk mb-10"
        >
          About
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left: narrative */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 max-w-2xl"
          >
            <p className="text-lg text-[#6B7078] leading-[1.7] font-inter">
              Full-stack developer with freelance experience building and ranking
              websites for service businesses. I specialize in Next.js development
              and technical/programmatic SEO — from writing the code to getting
              pages indexed and ranking in competitive local markets.
            </p>

            <p className="text-lg text-[#6B7078] leading-[1.7] font-inter">
              Currently building and growing{" "}
              <span className="text-[#1B1F24] dark:text-[#EDEBE4] font-medium">
                Emergency Care <span className="text-[#6B7078]">and</span> Maa Ambulance Services
              </span>
              , multi-city ambulance businesses, using the same SEO and
              engineering approach I bring to client work — so the strategies I
              recommend are ones I run on my own business first.
            </p>

            <a 
              href="https://www.linkedin.com/in/ravi-kr-sharma-1122a3299/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#14B8A6] hover:text-[#109E8E] transition-colors inline-flex items-center gap-1.5 w-fit font-inter mt-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14B8A6] focus-visible:outline-offset-2 rounded-sm"
            >
              Read full background on LinkedIn
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </motion.div>

          {/* Right: quick-scan facts */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full md:w-64 flex-shrink-0 flex flex-col gap-6 bg-[#EFEDE6] dark:bg-[#161A20] border border-[#DEDBD2] dark:border-[#2A2F36] rounded-sm p-6 h-fit"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7078] block mb-3">
                Based in
              </span>
              <span className="text-sm text-[#1B1F24] dark:text-[#EDEBE4] font-inter">
                India · Remote-friendly
              </span>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7078] block mb-3">
                Focus
              </span>
              <ul className="flex flex-col gap-1.5">
                {focusAreas.map((area) => (
                  <li key={area} className="text-sm text-[#1B1F24] dark:text-[#EDEBE4] font-inter">
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7078] block mb-3">
                Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] text-[#1B1F24] dark:text-[#EDEBE4] bg-[#F7F6F2] dark:bg-[#0E1116] px-2 py-1 rounded-sm border border-[#DEDBD2] dark:border-[#2A2F36]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;