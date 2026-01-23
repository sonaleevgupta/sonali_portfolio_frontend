import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Target, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Skills",
    description: "Python, Java, JavaScript with modern frameworks",
  },
  {
    icon: Target,
    title: "Problem Solver",
    description: "Strong DSA and algorithmic thinking",
  },
  {
    icon: Lightbulb,
    title: "Quick Learner",
    description: "Always exploring new technologies",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Effective collaboration and communication",
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-section-alt">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know me better
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <p className="text-lg text-foreground leading-relaxed">
                I'm <span className="font-semibold text-primary">Sonali Gupta</span>, a tech-focused 
                <span className="font-semibold"> Software Developer</span> and{" "}
                <span className="font-semibold">B.Sc. Computer Science</span> student at 
                Mumbai University.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I have hands-on experience in building secure, responsive, and user-centric 
                web applications using Python, Java, JavaScript, and full-stack technologies. 
                I enjoy working on real-world projects, problem-solving, and continuously 
                learning to build impactful software solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Based in <span className="text-primary font-medium">Mumbai, Maharashtra, India</span>, 
                I'm passionate about creating digital experiences that make a difference. 
                When I'm not coding, I'm exploring new technologies and staying updated 
                with the latest in the tech world.
              </p>
            </div>

            {/* Quick Info */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">Mumbai, India</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-sm">sonaleevgupta@gmail.com</p>
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
