import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award, Calendar, MapPin, BookOpen, ExternalLink } from "lucide-react";

interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  location: string;
  description?: string | string[];
}

const experiences: TimelineItem[] = [
  {
    title: "Laravel Web Developer",
    organization: "Mbixflow",
    period: "01/2026 – 03/2026",
    location: "Bhavnagar, India",
    description: [
      "Worked on Laravel-based web development projects in a professional environment.",
      "Built and maintained backend systems using PHP and Laravel, contributing to the development of 20+ modules/features and improving application performance and workflow efficiency."
    ]
  },
  {
    title: "Web Development Intern",
    organization: "RCInfotech",
    period: "05/2025 – 07/2025",
    location: "Bhavnagar, India",
    description: [
      "Contributed to building the company's client-focused website (rcinfotech.in) using modern web technologies.",
      "Collaborated on client-facing web development projects, delivering responsive websites and gaining experience in professional development workflows, debugging, and deployment processes."
    ]
  },
  {
    title: "Web Development Intern",
    organization: "Funnmedia",
    period: "06/2024 – 07/2024",
    location: "Ahmedabad, India",
    description: [
      "Completed a summer internship focused on frontend development and creative digital media, designing responsive UI components and contributing to web-based and digital content projects using modern frontend technologies.",
      "Worked on industry-level web development tasks, improving skills in frontend design, responsiveness, and digital content management."
    ]
  }
];

const educations: TimelineItem[] = [
  {
    title: "B.Tech in Information Technology",
    organization: "Gyanmanjari Innovative University",
    period: "2023 – Present",
    location: "Bhavnagar, India",
    description: "Currently in 4th year. Focused on web development, programming, and software engineering."
  },
  {
    title: "12th — Science (Group A)",
    organization: "Shree Swaminarayan Gurukul",
    period: "06/2022 – 05/2023",
    location: "Bhavnagar, India"
  },
  {
    title: "10th — SSC",
    organization: "Shree Swaminarayan Gurukul",
    period: "06/2019 – 05/2020",
    location: "Bhavnagar, India"
  }
];

const publications = [
  {
    title: "BIOMETRIC SECURITY USING AI: AN ANALYTICAL STUDY OF INTELLIGENT IDENTITY AUTHENTICATION SYSTEMS",
    journal: "International Research Journal of Modernization in Engineering Technology and Science",
    date: "30/06/2026",
    description: "An analytical study of intelligent identity authentication systems using AI and modern biometric standards.",
    link: "https://www.irjmets.com/upload_newfiles/irjmets80600083378/paper_file/irjmets80600083378.pdf"
  }
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <p className="section-subheading mx-auto">
            My professional journey, academic background, and research publications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Work Experience Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Work Experience</h3>
            </div>

            <div className="relative border-l border-border/80 ml-4 pl-8 space-y-12">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full border-4 border-background bg-primary group-hover:scale-125 transition-transform duration-300" />
                  
                  <div className="skill-card p-6 bg-card/40 hover:bg-card/75 border border-border/50 hover:border-primary/30 transition-all duration-300">
                    <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {exp.title}
                    </h4>
                    <div className="text-primary font-semibold mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span>{exp.organization}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-border" />
                      <span className="flex items-center gap-1 text-muted-foreground font-normal">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-border" />
                      <span className="flex items-center gap-1 text-muted-foreground font-normal">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2 text-muted-foreground text-sm list-disc pl-4">
                      {Array.isArray(exp.description) ? (
                        exp.description.map((point, pIdx) => (
                          <li key={pIdx} className="leading-relaxed">{point}</li>
                        ))
                      ) : (
                        <li className="leading-relaxed">{exp.description}</li>
                      )}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Publications */}
          <div className="space-y-12">
            {/* Education Timeline */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Education</h3>
              </div>

              <div className="relative border-l border-border/80 ml-4 pl-8 space-y-12">
                {educations.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="relative group"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full border-4 border-background bg-primary group-hover:scale-125 transition-transform duration-300" />
                    
                    <div className="skill-card p-6 bg-card/40 hover:bg-card/75 border border-border/50 hover:border-primary/30 transition-all duration-300">
                      <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {edu.title}
                      </h4>
                      <div className="text-primary font-semibold mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                        <span>{edu.organization}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-border" />
                        <span className="flex items-center gap-1 text-muted-foreground font-normal">
                          <Calendar size={14} />
                          {edu.period}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-border" />
                        <span className="flex items-center gap-1 text-muted-foreground font-normal">
                          <MapPin size={14} />
                          {edu.location}
                        </span>
                      </div>

                      {edu.description && (
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Publications */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Award size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Publications</h3>
              </div>

              {publications.map((pub, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="skill-card p-6 bg-gradient-to-br from-primary/5 to-cyan-500/5 hover:from-primary/10 hover:to-cyan-500/10 border border-primary/20 hover:border-primary/40 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary mt-1">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <span className="text-xs text-primary font-semibold block mb-2">{pub.date}</span>
                      <h4 className="text-lg font-bold text-foreground mb-2 leading-snug">
                        {pub.title}
                      </h4>
                      <p className="text-sm text-muted-foreground font-medium mb-3 italic">
                        {pub.journal}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {pub.description}
                      </p>
                      {pub.link && (
                        <a
                          href={pub.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium"
                        >
                          Read Paper
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
