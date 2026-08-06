"use client";
import { motion } from "framer-motion";

const techGroups = [
  {
    label: "Frontend:",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend:",
    skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL"],
  },
  {
    label: "Tools:",
    skills: ["Git", "Vercel"],
  },
];

const TechStackSection = () => {
  return (
    <section
      id="tech-stack"
      className="bg-[#F7F6F2] dark:bg-[#0E1116] py-10 border-t border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          {techGroups.map((group, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#6B7078] font-inter">
                {group.label}
              </span>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs text-[#1B1F24] dark:text-[#EDEBE4] bg-[#EFEDE6] dark:bg-[#161A20] px-2.5 py-1 rounded-sm border border-[#DEDBD2] dark:border-[#2A2F36] transition-colors duration-200 hover:border-[#14B8A6]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackSection;