import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Globe,
  Database,
  Wrench,
  Cpu,
  FileCode,
  Layout,
  Server,
  GitBranch,
  Terminal,
  Zap,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "from-violet-500 to-purple-600",
    skills: [
      { name: "Python", level: 85 },
      { name: "Java", level: 80 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    title: "Web Development",
    icon: Globe,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "REST APIs", level: 75 },
      { name: "Responsive Design", level: 90 },
    ],
  },
  {
    title: "Backend & Databases",
    icon: Database,
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "MySQL", level: 80 },
      { name: "SQL", level: 85 },
      { name: "Database Design", level: 75 },
      { name: "CRUD Operations", level: 85 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "from-orange-500 to-amber-500",
    skills: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "PyCharm", level: 75 },
    ],
  },
  {
    title: "Core CS",
    icon: Cpu,
    color: "from-pink-500 to-rose-500",
    skills: [
      { name: "DSA", level: 80 },
      { name: "OOP", level: 85 },
      { name: "Operating Systems", level: 75 },
      { name: "DBMS", level: 80 },
    ],
  },
];

const techStack = [
  { name: "Python", icon: FileCode, color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
  { name: "Java", icon: Code2, color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
  { name: "JavaScript", icon: Terminal, color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
  { name: "HTML/CSS", icon: Layout, color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { name: "MySQL", icon: Database, color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
  { name: "Git", icon: GitBranch, color: "bg-red-500/10 text-red-600 dark:text-red-400" },
  { name: "REST API", icon: Server, color: "bg-green-500/10 text-green-600 dark:text-green-400" },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-section-alt relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-40 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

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
            <Zap className="w-4 h-4" />
            Technical Skills
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Tech Stack Pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all cursor-default`}
              whileHover={{ scale: 1.05, y: -3 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.1 * index }}
            >
              <div className={`p-1.5 rounded-md ${tech.color}`}>
                <tech.icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
              whileHover={{ y: -8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="font-bold text-lg">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
