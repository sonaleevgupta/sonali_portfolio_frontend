import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science (B.Sc.) in Computer Science",
    institution: "University of Mumbai",
    period: "2023 – 2026 (Expected)",
    description:
      "Focus on Data Structures & Algorithms, Operating Systems, DBMS, and Object-Oriented Programming.",
    icon: GraduationCap,
    current: true,
  },
  {
    degree: "Software Development Prodegree",
    institution: "National Skill Development Corporation (NSDC)",
    period: "2023",
    description:
      "Industry-oriented training with hands-on experience in software and web development.",
    icon: Award,
    current: false,
  },
];

export const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Academic journey and professional certifications
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent hidden md:block" />

            {education.map((item, index) => (
              <motion.div
                key={index}
                className="relative mb-8 last:mb-0"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="flex gap-6">
                  {/* Icon */}
                  <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-full gradient-bg items-center justify-center shadow-lg shadow-primary/20 z-10">
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`flex-1 p-6 rounded-xl border transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 ${
                      item.current
                        ? "bg-card border-primary/30"
                        : "bg-card border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <div className="md:hidden w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary-foreground" />
                      </div>
                      {item.current && (
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-2">{item.degree}</h3>
                    <p className="text-primary font-medium mb-2">{item.institution}</p>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="w-4 h-4" />
                      {item.period}
                    </div>
                    
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
