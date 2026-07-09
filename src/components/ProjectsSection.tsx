import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Gamepad2, Building2, Layers, Zap, Monitor, BookOpen } from "lucide-react";

const projects = [
  {
    title: "India Independent Philosophical Journal (IIPJ)",
    description:
      "An international, peer-reviewed academic journal platform featuring multi-volume archive management, PDF research paper distribution, call-for-papers workflows, and an optimized editorial UI/UX.",
    tags: ["PHP", "MySQL", "CSS", "JavaScript", "Academic Platform"],
    icon: BookOpen,
    featured: true,
    links: {
      github: "https://github.com/UtsavDungrani",
      demo: "https://iipj.in/",
    },
  },
  {
    title: "Krishna Profile",
    description:
      "Professional website for a transmission line hardware manufacturing company. Features modern responsive pages, performance optimization, and custom interactive assets.",
    tags: ["React.js", "Node.js", "Tailwind CSS", "Industrial Client"],
    icon: Zap,
    featured: true,
    links: {
      github: "https://github.com/UtsavDungrani",
      demo: "https://krishnaprofile.com/",
    },
  },
  {
    title: "RCInfotech Website",
    description:
      "Industry-level business website for a computer servicing company, designed and built to handle customer workflows, service catalog, and support channels.",
    tags: ["PHP", "Laravel", "MySQL", "Business Portal"],
    icon: Monitor,
    featured: false,
    links: {
      github: "https://github.com/UtsavDungrani",
      demo: "http://rcinfotech.in/",
    },
  },
  {
    title: "Playsphere",
    description:
      "A feature-rich gaming platform hosting classic interactive games such as Ludo, Chess, Connect 4, and many more. Built with a modern UI/UX to offer a seamless and immersive web-based gaming experience.",
    tags: ["HTML", "JavaScript", "Tailwind CSS", "Interactive Web"],
    icon: Gamepad2,
    featured: false,
    links: {
      github: "https://github.com/UtsavDungrani",
      demo: "https://playsphere.utsavdungrani.in/",
    },
  },
  {
    title: "Funnmedia App Bundle Page",
    description:
      "Created a modern, responsive marketing webpage featuring subscription bundle pricing, app showcase sections, feature comparisons, and conversion-focused UI/UX design.",
    tags: ["HTML", "CSS", "JavaScript", "Marketing Page"],
    icon: Layers,
    featured: false,
    links: {
      github: "https://github.com/UtsavDungrani",
      demo: "https://funnmedia.com/bundle/",
    },
  },
  {
    title: "Purusharth Engineering",
    description:
      "Corporate website for a flange manufacturing company. Showcases product catalogs, technical specifications, and company details with clean CSS styling.",
    tags: ["HTML", "CSS", "JavaScript", "Corporate Web"],
    icon: Building2,
    featured: false,
    links: {
      github: "https://github.com/UtsavDungrani",
      demo: "https://purusharthengineering.com/",
    },
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subheading mx-auto">
            Real-world applications, client projects, and platforms focused on clean frontend and robust backend logic
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="project-card"
            >
              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary glow-effect-sm">
                      <project.icon size={24} />
                    </div>
                    {project.featured && (
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => {
                    const isSpecial = ["Academic Platform", "Industrial Client", "Business Portal"].includes(tag);
                    return (
                      <span
                        key={tag}
                        className={`px-3 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground ${
                          isSpecial
                            ? "hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transform-gpu hover:scale-105 hover:shadow-md transition-all duration-200"
                            : "transition-colors"
                        }`}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Decorative gradient line */}
              <div className="h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
            </motion.div>
          ))}
        </div>

        {/* More Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/UtsavDungrani"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            <Github size={18} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
