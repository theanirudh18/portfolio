"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Code, Award, Globe, ArrowUpRight, Sparkles, UserCheck } from "lucide-react";
import TechStack from "@/components/ui/TechStack";
import Image from "next/image";
import Link from "next/link";

interface SkillItem {
  category: string;
  skills: string[];
}

const technicalSkills: SkillItem[] = [
  {
    category: "Programming",
    skills: ["C++", "Python", "SQL", "JavaScript", "TypeScript"],
  },
  {
    category: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST API Development",
    ],
  },
  {
    category: "Frontend & DBs",
    skills: [
      "HTML",
      "CSS",
      "Bootstrap",
      "React.js",
      "MySQL",
      "PostgreSQL",
      "MongoDB"
    ],
  },
  {
    category: "Other Tools & Concepts",
    skills: [
      "Generative AI",
      "OpenCV",
      "Power BI",
      "Tableau",
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Data Structures & Algorithms",
      "OOP",
      "JWT Authentication",
      "Cybersecurity Fundamentals"
    ],
  },
];

// Memoized Components for better performance
const StatCard = ({ icon: Icon, color, value, label, description, animation }: {
  icon: React.ElementType;
  color: string;
  value: string | number;
  label: string;
  description: string;
  animation: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ duration: 0.5 }}
    className="relative group"
  >
    <div className="relative z-10 bg-slate-900/50 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full flex flex-col justify-between">
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>

      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-white/10 transition-transform group-hover:rotate-6">
          <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
        </div>
        <span
          className="text-2xl sm:text-4xl font-bold text-white"
        >
          {value}
        </span>
      </div>

      <div>
        <p
          className="text-xs sm:text-sm uppercase tracking-wider text-gray-300 mb-2"
        >
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p
            className="text-xs text-gray-400"
          >
            {description}
          </p>
          <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
        </div>
      </div>
    </div>
  </motion.div>
);

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  // Stats data for display
  const statsData = [
    {
      icon: Code,
      color: "from-cyan-600 to-blue-600",
      value: "4+",
      label: "Live Projects",
      description: "Full-stack apps developed",
      animation: "fade-right",
    },
     {
      icon: Sparkles,
      color: "from-cyan-600 to-blue-600",
      value: "8.0",
      label: "CGPA",
      description: "Bachelor of Engineering",
      animation: "fade-right",
    },
    {
      icon: Award,
      color: "from-blue-600 to-cyan-600",
      value: "3+",
      label: "Certifications",
      description: "Infosys, Forage, CBMOOC",
      animation: "fade-up",
    },
    {
      icon: UserCheck,
      color: "from-cyan-600 to-blue-600",
      value: "1",
      label: "Leadership Role",
      description: "Core Member AI Club",
      animation: "fade-left",
    },
    {
      icon: Award,
      color: "from-cyan-600 to-blue-600",
      value: "2",
      label: "Competitions",
      description: "Smart India Hackathon, Cryptic Coding",
      animation: "fade-left",
    },
  ];

  return (
    <section id="about" className="py-12 md:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8 md:mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-600/20 rounded-full blur-3xl opacity-30"></div>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold theme-gradient-text relative z-10"
            >
              About Me
            </h2>

            <p
              className="mt-2 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base flex items-center justify-center gap-2 relative z-10"
            >
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
              Software Developer
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
            </p>
          </div>

          {/* Profile section - better mobile layout */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center mb-12">
            <div className="lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
              <div
                className="relative group max-w-[220px] sm:max-w-[280px] md:max-w-[320px]"
              >
                {/* Gradient backgrounds - reduced for mobile */}
                <div className="absolute -inset-4 sm:-inset-6 opacity-[25%] z-0 hidden sm:block">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-500 to-blue-600 rounded-full blur-2xl animate-pulse" />
                  <div className="absolute inset-0 bg-gradient-to-l from-blue-500 via-cyan-500 to-blue-600 rounded-full blur-2xl opacity-50" />
                </div>

                <div className="relative">
                  <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-[0_0_40px_rgba(120,119,198,0.3)] transform transition-all duration-700 group-hover:scale-105">
                    <div className="absolute inset-0 border-4 border-white/20 rounded-full z-20 transition-all duration-700 group-hover:border-white/40 group-hover:scale-105" />

                    {/* Overlay effects - simplified for mobile */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 z-10 transition-opacity duration-700 group-hover:opacity-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 via-transparent to-cyan-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <Image
                      src="/images/profile.jpg"
                      alt="Anirudh Singh"
                      fill
                      className="object-cover scale-[1.15] transition-all duration-700 group-hover:scale-[1.25] group-hover:rotate-2"
                    />

                    {/* Simpler hover effects for better performance */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 z-20">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 space-y-4 md:space-y-6 text-center lg:text-left order-2 lg:order-1">
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold"
              >
                <span className="theme-gradient-text">
                  Hello, I'm
                </span>
                <span
                  className="block mt-2 text-gray-200"
                >
                  ANIRUDH SINGH
                </span>
              </h2>

              <p
                className="text-sm sm:text-base text-gray-400 leading-relaxed"
              >
                I'm a motivated Software Developer with strong foundations in C++, Python, SQL, and full-stack development. I have hands-on experience building scalable applications and AI-powered solutions. Skilled in REST API development with FastAPI, Generative AI integration, and secure backend architecture.
              </p>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 w-full">
                <Link
                  href="/images/anirudh_singh_resume.pdf"
                  target="_blank"
                  download
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 rounded-lg theme-gradient-bg text-white font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-600/20">
                    <FileText className="w-4 h-4 md:w-5 md:h-5" /> Download CV
                  </button>
                </Link>

                <Link
                  href="#projects"
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 rounded-lg border border-cyan-500/50 text-cyan-400 font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 hover:bg-cyan-500/10">
                    <Code className="w-4 h-4 md:w-5 md:h-5" /> View Projects
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Cards - improved mobile layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
            <div className="bg-slate-900/60 border border-slate-800/70 backdrop-blur-sm p-4 md:p-6 rounded-xl hover:shadow-lg hover:shadow-cyan-600/10 transition-all duration-300">
              <h3 className="text-lg md:text-xl font-semibold mb-4 theme-gradient-text">My Journey</h3>
              <div className="space-y-3 md:space-y-4 text-slate-300 text-sm md:text-base">
                <p>
                  As a Computer Science and Design student at Atria Institute of Technology, my passion lies in developing efficient and scalable software solutions. I'm actively involved in building full-stack applications and integrating intelligent features into them.
                </p>
                <p>
                  I'm a core member of the AI Club at my institute, where I organize AI/ML workshops, collaborative technical projects, and mentor peers in Python programming and AI tools.
                </p>
                <p>
                  I have actively participated in national-level competitions like the Smart India Hackathon 2025, where I collaborated within a multidisciplinary team to develop a scalable sports talent assessment platform.
                </p>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/70 backdrop-blur-sm p-4 md:p-6 rounded-xl hover:shadow-lg hover:shadow-cyan-600/10 transition-all duration-300">
              <h3 className="text-lg md:text-xl font-semibold mb-4 theme-gradient-text">Technical Expertise</h3>
              <div className="space-y-4 md:space-y-6">
                {technicalSkills.map((skillItem) => (
                  <div key={skillItem.category}>
                    <h4 className="text-base md:text-lg font-medium mb-2 text-slate-200">
                      {skillItem.category}
                    </h4>
                    <TechStack technologies={skillItem.skills} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education and Experience Tabs - fixed for mobile */}
          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="education" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-slate-900/60 border border-slate-800/70 backdrop-blur-sm">
                <TabsTrigger
                  value="education"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
                >
                  Education
                </TabsTrigger>
                <TabsTrigger
                  value="experience"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
                >
                  Experience
                </TabsTrigger>
              </TabsList>

              <TabsContent value="education" className="mt-6">
                <Card className="bg-slate-900/60 border border-slate-800/70 backdrop-blur-sm">
                  <CardContent className="p-4 md:p-6 space-y-4">
                    <div className="border-l-2 border-cyan-500 pl-4 space-y-6">
                      <div>
                        <h3 className="text-base md:text-lg font-medium text-slate-200">Pre-University</h3>
                        <p className="text-sm text-slate-300">PCM</p>
                        <p className="text-xs text-slate-400">2022</p>
                      </div>
                      <div>
                        <h3 className="text-base md:text-lg font-medium text-slate-200">Atria Institute of Technology, Bengaluru</h3>
                        <p className="text-sm text-slate-300">Bachelor of Engineering - Computer Science and Design</p>
                        <p className="text-xs text-slate-400">2023 - Present</p>
                        <p className="text-xs theme-gradient-text mt-1">CGPA: 8.0</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="experience" className="mt-6">
                <Card className="bg-slate-900/60 border border-slate-800/70 backdrop-blur-sm">
                  <CardContent className="p-4 md:p-6 space-y-4">
                    <div className="border-l-2 border-cyan-500 pl-4 space-y-6">
                      <div>
                        <h3 className="text-base md:text-lg font-medium text-slate-200">Core Member</h3>
                        <p className="text-sm theme-gradient-text">AI Club | Atria Institute of Technology</p>
                        <p className="text-sm text-slate-300 mt-1">
                          - Organized AI/ML workshops and collaborative technical projects.
                          <br />- Mentored peers in Python programming and AI tools.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
