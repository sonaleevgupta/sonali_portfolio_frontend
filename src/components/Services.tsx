import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Monitor } from "lucide-react";
import { Brain } from "lucide-react";


import { useRef } from "react";
import {
  Globe,
  Code2,
  Server,
  Layout,
  Smartphone,
  ArrowRight,
  Briefcase,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Creating modern, fast, and responsive websites using the latest web technologies and best practices.",
    features: ["Custom websites", "Modern UI/UX", "Performance optimized"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building robust software solutions with clean code architecture and efficient algorithms.",
    features: ["Clean code", "Scalable solutions", "Best practices"],
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Developing secure and scalable backend systems with database integration and API design.",
    features: ["API design", "Database integration", "Secure systems"],
    color: "from-emerald-500 to-teal-500",
  },

  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Crafting websites that look and work perfectly on all devices, from mobile to desktop.",
    features: ["Mobile-first", "Cross-device", "Adaptive layouts"],
    color: "from-pink-500 to-rose-500",
  },

{
  icon: Monitor,
  title: "Frontend Development",
  description:
    "Building responsive, interactive, and user-friendly interfaces using modern frontend technologies.",
  features: [
    "Responsive UI design",
    "Interactive components",
    "Performance optimization"
  ],
  color: "from-blue-500 to-indigo-500",
},
{
  icon: Brain,
  title: "AI-Integrated Solutions",
  description:
    "Building intelligent, AI-powered features that enhance user experience and automate real-world business workflows.",
  features: [
    "AI chatbots & virtual assistants",
    "API-based AI integration",
    "Smart automation & insights"
  ],
  color: "from-purple-500 to-fuchsia-500",
},



];

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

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
            <Briefcase className="w-4 h-4" />
            What I Offer
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Professional services to help bring your ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative p-7 rounded-2xl bg-card border border-border overflow-hidden transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Decorative corner gradient */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

              <div className="relative z-10">
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-muted-foreground mb-5 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary group/link"
                  whileHover={{ x: 5 }}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
