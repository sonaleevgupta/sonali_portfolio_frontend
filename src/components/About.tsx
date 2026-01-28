import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Target, Users, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Skills",
    description: "Python, Java, JavaScript with modern frameworks",
    color: "from-primary to-primary/80",
  },
  {
    icon: Target,
    title: "Problem Solver",
    description: "Strong DSA and algorithmic thinking",
    color: "from-accent to-accent/80",
  },
  {
    icon: Lightbulb,
    title: "Quick Learner",
    description: "Always exploring new technologies",
    color: "from-primary to-accent",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Effective collaboration and communication",
    color: "from-accent to-primary",
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="section-padding bg-section-alt relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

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
            <Sparkles className="w-4 h-4" />
            About Me
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Get to Know <span className="gradient-text">Me Better</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Passionate developer crafting digital experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <div className="relative">
                <div className="absolute -left-4 top-0 bottom-0 w-1 gradient-bg rounded-full" />
                <p className="text-xl text-foreground leading-relaxed pl-6">
                  I'm <span className="font-bold gradient-text">Sonali Gupta</span>, a passionate{" "}
                  <span className="font-semibold">Software Developer</span> and{" "}
                  <span className="font-semibold">B.Sc. Computer Science</span> student at
                University of Mumbai.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                I have hands-on experience in building secure, responsive, and user-centric
                web applications using Python, Java, JavaScript, and full-stack technologies.
                I enjoy working on real-world projects, problem-solving, and continuously
                learning to build impactful software solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Based in <span className="text-primary font-medium">Mumbai, Maharashtra, India</span>,
                I'm passionate about creating digital experiences that make a difference.
              </p>
            </div>

            {/* Quick Info Cards */}
            <motion.div
              className="mt-10 grid grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.div
                variants={itemVariants}
                className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <p className="text-sm text-muted-foreground mb-1">📍 Location</p>
                <p className="font-semibold text-lg">Mumbai, India</p>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <p className="text-sm text-muted-foreground mb-1">📧 Email</p>
                <p className="font-semibold text-sm truncate">sonaleevgupta@gmail.com</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-5"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="group relative p-6 rounded-2xl bg-card border border-border overflow-hidden transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </motion.div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
