import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  Target,
  Lightbulb,
} from "lucide-react";

const interests = [
  { emoji: "🎨", title: "UI/UX Design", subtitle: "Interactive Figma Layouts" },
  { emoji: "🌐", title: "3D Web", subtitle: "Three.js Experiences" },
  { emoji: "🚀", title: "Modern Tech", subtitle: "SaaS & Client Solutions" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="section-subheading mx-auto">
            B.Tech IT student passionate about full-stack web development and building business-oriented solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Education Summary */}
            <div className="skill-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Academic Background
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Currently pursuing a <span className="text-primary">B.Tech in Information Technology</span> (4th year) at <span className="text-primary">Gyanmanjari Innovative University</span>, Bhavnagar. Focused on software engineering, web development, and database architecture.
                  </p>
                </div>
              </div>
            </div>

            {/* Focus Areas */}
            <div className="skill-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Focus Areas
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Strong interest in <span className="text-primary">UI/UX design</span>, <span className="text-primary">3D web experiences (Three.js)</span>, and developing robust backend systems. Experienced in collaborating with professional teams to deliver high-quality, scalable websites.
                  </p>
                </div>
              </div>
            </div>

            {/* Philosophy */}
            <div className="skill-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    My Philosophy
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I believe in developing business-oriented solutions that solve real problems. I value continuous learning, code quality, and building clean, responsive interfaces that delight users.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interests Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Beyond Coding
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: 0.5 + index * 0.1,
                  }}
                  className="skill-card text-center group cursor-default"
                >
                  <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">
                    {interest.emoji}
                  </span>
                  <h4 className="font-medium text-foreground mb-1">
                    {interest.title}
                  </h4>
                  <p className="text-sm text-primary">
                    {interest.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20"
            >
              <p className="text-lg italic text-muted-foreground">
                "The best way to predict the future is to create it. I aim to write clean code, design seamless user experiences, and build applications that make a difference."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
