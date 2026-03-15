"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, Code2, ArrowRight } from "lucide-react";

interface ProjectTag {
  name: string;
  color: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: ProjectTag[];
  technologies?: string[];
  github: string;
  demo?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "ClothCycle - Clothing Donation & Recycling Platform",
    description:
      "Engineered full-stack donation management system with QR-based verification, scalable REST APIs, structured database schema, and environmental impact tracking.",
    image: "/images/projects/clothcycle.png",
    tags: [
      { name: "Node.js", color: "bg-green-500" },
      { name: "Express.js", color: "bg-blue-500" },
      { name: "MySQL", color: "bg-purple-500" },
      { name: "Full-Stack", color: "bg-yellow-500" },
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/theanirudh18/ClothCycle",
  },
  {
    id: 2,
    title: "Sports Talent Assessment Platform",
    description:
      "Developed a technology-driven platform for accessible sports talent identification with scalable architecture and user-friendly evaluation workflows. Collaborated within a multidisciplinary Smart India Hackathon 2025 team.",
    image: "/images/projects/sports.png",
    tags: [
      { name: "Hackathon", color: "bg-green-500" },
      { name: "Scalable Architecture", color: "bg-blue-500" },
      { name: "Platform", color: "bg-purple-500" },
    ],
    technologies: ["Software Architecture"],
    github: "https://github.com/theanirudh18",
  },
  {
    id: 3,
    title: "Spoof Detection System",
    description:
      "Developed an advanced computer vision model to detect spoof attempts using motion analysis.",
    image: "/images/projects/spoof.png",
    tags: [
      { name: "Computer Vision", color: "bg-blue-500" },
      { name: "Python", color: "bg-purple-500" },
      { name: "Anti-Spoofing", color: "bg-green-500" },
    ],
    technologies: ["Python", "OpenCV"],
    github: "https://github.com/theanirudh18/spoof-check-Sih-",
  },
  {
    id: 4,
    title: "Location-Based Tourist Finder",
    description:
      "Built an interactive map-based search application with radius filtering and visualization capabilities.",
    image: "/images/projects/tourist.png",
    tags: [
      { name: "Web App", color: "bg-blue-500" },
      { name: "Maps", color: "bg-red-500" },
      { name: "Visualization", color: "bg-purple-500" },
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Leaflet.js"],
    github: "https://github.com/theanirudh18/Anirudh-tourist-",
  },
];

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="group bg-slate-900/50 hover:bg-slate-900/70 backdrop-blur-sm border border-slate-800/60 hover:border-indigo-600/20 rounded-xl overflow-hidden shadow-lg hover:shadow-indigo-600/10 transition-all duration-300 flex flex-col h-full">
      <div className="p-5">
        <div className="relative overflow-hidden rounded-lg mb-4">
          <Image
            src={project.image}
            alt={project.title}
            width={400}
            height={225}
            className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-500"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-purple-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <div className="w-full">
              <div className="flex flex-wrap gap-1 mb-2">
                {project.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className={`text-xs px-2 py-0.5 rounded-full text-white border border-white/10 ${tag.color} bg-opacity-40`}
                  >
                    {tag.name}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="bg-slate-600 bg-opacity-30 text-xs px-2 py-0.5 rounded-full text-white border border-slate-600 border-opacity-20">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-grow space-y-3">
          <h3 className="text-xl font-semibold theme-gradient-text">
            {project.title}
          </h3>

          <p className="text-gray-300/80 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="pt-4 flex items-center justify-between mt-4">
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
          >
            <span className="text-sm font-medium">GitHub</span>
            <FaGithub className="w-4 h-4" />
          </Link>

          {project.demo ? (
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg theme-gradient-bg opacity-90 hover:opacity-100 text-white transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            >
              <span className="text-sm font-medium">Demo</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            >
              <span className="text-sm font-medium">Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <section id="projects" className="py-12 md:py-20 relative overflow-x-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-cyan-950/10 to-slate-950 opacity-50"></div>
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-cyan-900/5 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-cyan-900/5 to-transparent"></div>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-12 md:mb-16 relative">
          {/* Decorative element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl opacity-30"></div>

          <motion.h2
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-4 theme-gradient-text relative z-10"
            data-aos="fade-up"
          >
            Projects & Applications
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-3xl mx-auto text-sm md:text-base relative z-10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Showcasing the practical applications of my research in artificial
            intelligence and machine learning.
          </motion.p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
