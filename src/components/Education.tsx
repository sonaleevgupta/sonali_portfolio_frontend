import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar, BookOpen, Sparkles } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science (B.Sc.) in Computer Science",
    institution: "University of Mumbai",
    period: "2023 – 2026 (Expected)",
    description:
      "Focus on Data Structures & Algorithms, Operating Systems, DBMS, and Object-Oriented Programming.",
    icon: GraduationCap,
    current: true,
    highlights: ["DSA", "OOP", "DBMS", "OS"],
  },
  {
    degree: "Software Development Prodegree",
    institution: "National Skill Development Corporation (NSDC)",
    period: "2023",
    description:
      "Industry-oriented training with hands-on experience in software and web development.",
    icon: Award,
    current: false,
    highlights: ["Web Dev", "Software Dev", "Industry Training"],
  },
];

export const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <BookOpen className="w-4 h-4" />
            Education
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Academic Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Building a strong foundation in computer science and software and AI agent development
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 hidden md:block" />

            {education.map((item, index) => (
              <motion.div
                key={index}
                className="relative mb-12 last:mb-0"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="flex gap-6 md:gap-8">
                  {/* Timeline Icon */}
                  <motion.div
                    className="hidden md:flex flex-shrink-0 w-24 h-24 rounded-2xl gradient-bg items-center justify-center shadow-xl shadow-primary/20 z-10"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                  >
                    <item.icon className="w-10 h-10 text-primary-foreground" />
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    className={`flex-1 p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 ${
                      item.current
                        ? "bg-gradient-to-br from-card via-card to-primary/5 border-primary/30"
                        : "bg-card border-border hover:border-primary/30"
                    }`}
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <div className="md:hidden w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      {item.current && (
                        <motion.span
                          className="px-4 py-1.5 text-xs font-bold rounded-full gradient-bg text-primary-foreground flex items-center gap-1"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Sparkles className="w-3 h-3" />
                          Currently Pursuing
                        </motion.span>
                      )}
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold mb-2">{item.degree}</h3>
                    <p className="text-primary font-semibold text-lg mb-3">{item.institution}</p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-medium">{item.period}</span>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-5">
                      {item.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
