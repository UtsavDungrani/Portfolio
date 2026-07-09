import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Palette,
  Braces,
  Atom,
  Wind,
  Box,
  Layers,
  Grid,
  Server,
  Boxes,
  Cpu,
  Database,
  HardDrive,
  Leaf,
  Terminal,
  Code,
  Coffee,
  GitBranch,
  Github,
  Gitlab,
  Figma,
  Globe,
  Languages,
  MessageSquare,
  LucideIcon
} from "lucide-react";

interface Skill {
  name: string;
  icon: LucideIcon;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: Code2 },
      { name: "CSS3", icon: Palette },
      { name: "JavaScript (ES6+)", icon: Braces },
      { name: "React.js", icon: Atom },
      { name: "Tailwind CSS", icon: Wind },
      { name: "Three.js", icon: Box },
      { name: "jQuery", icon: Layers },
      { name: "Bootstrap", icon: Grid },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "PHP", icon: Server },
      { name: "Laravel", icon: Boxes },
      { name: "Node.js", icon: Cpu },
      { name: "MySQL", icon: Database },
      { name: "SQLite", icon: HardDrive },
      { name: "MongoDB", icon: Leaf },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "C Programming", icon: Terminal },
      { name: "Python", icon: Code },
      { name: "Java", icon: Coffee },
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Github },
      { name: "GitLab", icon: Gitlab },
      { name: "Figma", icon: Figma },
    ],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="section-subheading mx-auto">
            Technologies, programming languages, and design tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="skill-card p-6"
            >
              <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3,
                    }}
                    className="flex items-center gap-2.5 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group cursor-default"
                  >
                    <skill.icon className="w-5 h-5 text-primary group-hover:scale-110 group-hover:text-white transition-all duration-200" />
                    <span className="text-sm text-foreground font-medium">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border/50">
            <span className="text-primary">💡</span>
            <span className="text-muted-foreground text-sm">
              Always learning, always growing, technology never stops evolving
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
