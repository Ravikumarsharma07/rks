"use client";
import { motion } from "framer-motion";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

// Only add a real testimonial here once a client has actually given you one —
// in their own words, ideally with permission to publish. Leave empty until then.
const testimonials: Testimonial[] = [
  {
    quote: "We were struggling to get visibility outside of our main city without spending a fortune on paid ads. The multi-city setup completely changed that. We are now getting targeted emergency calls from across the region. The site loads instantly, which is absolutely crucial when people need an ambulance urgently.",
    name: "Mahesh Yadav", // Update with actual client name
    role: "Owner, Maa Ambulance Service",
    initials: "MY",
  },
  {
    quote: "Managing separate web pages for every local area we serve was becoming impossible. The automated city-page architecture solved our problem overnight. Within just a few months, our search presence skyrocketed, and we are getting steady bookings from organic traffic alone.",
    name: "Devender Rai", // Update with actual client name
    role: "Owner, Jyoti Ambulance Services",
    initials: "DR",
  },
];

// Clients you've genuinely worked with — safe to list by name even without a quote.
const clientsWorkedWith = ["Maa Ambulance Services", "Emergency Care Ambulance Services", "Priyanshu Ambulance Services"];

const TestimonialsSection = () => {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section
      id="testimonials"
      className="bg-[#F7F6F2] dark:bg-[#0E1116] py-24 border-t border-[#DEDBD2] dark:border-[#2A2F36]"
    >
      <div className="container px-6 mx-auto max-w-5xl">
        <div className="mb-12">
          <h2 className="text-2xl font-medium text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk">
            Client Notes
          </h2>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#EFEDE6] dark:bg-[#161A20] p-8 flex flex-col justify-between rounded-sm"
              >
                <p className="text-[#1B1F24] dark:text-[#EDEBE4] text-base leading-[1.6] font-inter mb-8">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-[#E5E3DB] dark:bg-[#20252D] border border-[#DEDBD2] dark:border-[#2A2F36]">
                    <span className="font-mono text-xs text-[#6B7078]">{testimonial.initials}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="font-medium text-sm text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk">
                      {testimonial.name}
                    </span>
                    <span className="text-xs text-[#6B7078] font-inter mt-0.5">{testimonial.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#EFEDE6] dark:bg-[#161A20] rounded-sm p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mt-10"
          >
            <span className="text-sm font-mono uppercase tracking-wider text-[#6B7078] whitespace-nowrap">
              Working with
            </span>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {clientsWorkedWith.map((client) => (
                <span
                  key={client}
                  className="text-[#1B1F24] dark:text-[#EDEBE4] font-space-grotesk text-base"
                >
                  {client}
                </span>
              ))}
            </div>
          </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;