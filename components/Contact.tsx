"use client";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useState } from "react";

const ContactSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot — real users never fill this, bots often do
  });
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot tripped — silently drop without alerting the bot
    if (formData.company) return;

    setIsSubmitted(true);
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.status === 200) {
        setFormData({ name: "", email: "", message: "", company: "" });
        toast({
          title: "Success",
          description: "Message sent successfully",
          variant: "default",
        });
      } else {
        console.log(response);
        toast({
          title: "Error occurred",
          description: "Message not sent",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.log(error);
      toast({
        title: "Error occurred",
        description: "Message not sent",
        variant: "destructive",
      });
    } finally {
      setIsSubmitted(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F7F6F2] dark:bg-[#0E1116] py-24">
      <div className="container px-6 mx-auto max-w-5xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Column: Info & Direct Links */}
          <div className="w-full lg:w-5/12 flex flex-col">
            <h2 className="text-2xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk mb-4">
              Get in touch
            </h2>
            <p className="text-[#6B7078] text-base leading-[1.6] font-inter mb-8">
              Whether you need a full Next.js build or a programmatic SEO overhaul, let's discuss your technical requirements.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              <a
                href="mailto:ravikrsharma207@example.com"
                className="flex items-center gap-3 text-[#1B1F24] dark:text-[#EDEBE4] hover:text-[#14B8A6] dark:hover:text-[#14B8A6] transition-colors font-inter font-medium text-sm w-fit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6B7078]">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                ravikrsharma207@example.com
              </a>
              <a
                href="https://wa.me/+918920878094"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#1B1F24] dark:text-[#EDEBE4] hover:text-[#14B8A6] dark:hover:text-[#14B8A6] transition-colors font-inter font-medium text-sm w-fit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6B7078]">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                WhatsApp Message
              </a>
              <a
                href="https://cal.com/ravi_kr_sharma7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#1B1F24] dark:text-[#EDEBE4] hover:text-[#14B8A6] dark:hover:text-[#14B8A6] transition-colors font-inter font-medium text-sm w-fit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6B7078]">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                Book a discovery call
              </a>
            </div>

            <div className="flex flex-col gap-2 pt-6 border-t border-[#DEDBD2] dark:border-[#2A2F36]">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"></div>
                <span className="text-xs font-mono text-[#6B7078]">
                  Based in <span className="text-[#1B1F24] dark:text-[#EDEBE4]">IST (GMT+5:30)</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"></div>
                <span className="text-xs font-mono text-[#6B7078]">
                  Usually replies within <span className="text-[#1B1F24] dark:text-[#EDEBE4]">24 hours</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"></div>
                <span className="text-xs font-mono text-[#6B7078]">
                  Project packages from <span className="text-[#1B1F24] dark:text-[#EDEBE4]">$129 USD</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="w-full lg:w-7/12">
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="bg-[#EFEDE6] dark:bg-[#161A20] p-8 rounded-sm border border-[#DEDBD2] dark:border-[#2A2F36] flex flex-col gap-5"
            >
              {/* Honeypot — hidden from real users, off-screen not display:none so bots still "see" it */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-inter">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#F7F6F2] dark:bg-[#0E1116] border border-[#DEDBD2] dark:border-[#2A2F36] rounded-sm px-4 py-2.5 text-[#1B1F24] dark:text-[#EDEBE4] font-inter focus:outline-none focus:border-[#14B8A6] transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-inter">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#F7F6F2] dark:bg-[#0E1116] border border-[#DEDBD2] dark:border-[#2A2F36] rounded-sm px-4 py-2.5 text-[#1B1F24] dark:text-[#EDEBE4] font-inter focus:outline-none focus:border-[#14B8A6] transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-inter">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#F7F6F2] dark:bg-[#0E1116] border border-[#DEDBD2] dark:border-[#2A2F36] rounded-sm px-4 py-2.5 text-[#1B1F24] dark:text-[#EDEBE4] font-inter focus:outline-none focus:border-[#14B8A6] transition-colors resize-y"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitted}
                className="mt-2 bg-[#14B8A6] hover:bg-[#109E8E] disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-md font-medium transition-colors w-full sm:w-auto self-start text-sm"
              >
                {isSubmitted ? "Sending..." : "Send message"}
              </button>

              <p className="text-xs text-[#6B7078] font-inter -mt-1">
                I'll only use this to reply about your project — no spam, no sharing your info.
              </p>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;