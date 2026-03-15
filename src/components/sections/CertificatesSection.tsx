"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: Date;
  category: "research" | "industry" | "course" | "open-source" | "conference" | "hackathon";
  link?: string;
  credentialId?: string;
  skills?: string[];
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Smart India Hackathon Participant",
    organization: "Smart India Hackathon",
    date: new Date("2024-09-01"),
    category: "hackathon",
    skills: ["Innovative Solutions", "Scalable Development", "Real-world Solutions"],
  },
  {
    id: 2,
    title: "2nd Rank - IPL Auction Strategy Simulation",
    organization: "IIT Bombay E-Cell",
    date: new Date("2024-03-01"),
    category: "hackathon",
    skills: ["Strategy", "Simulation", "Analytical Thinking"],
  },
  {
    id: 3,
    title: "Programming in C",
    organization: "Infosys",
    date: new Date("2025-01-01"),
    category: "course",
    skills: ["Programming", "C Language", "Data Structures"],
  },
  {
    id: 4,
    title: "Cybersecurity Analyst Simulation",
    organization: "Forage",
    date: new Date("2025-02-01"),
    category: "course",
    skills: ["Cybersecurity", "Network Analysis", "Security Intelligence"],
  },
  {
    id: 5,
    title: "Cybersecurity Program",
    organization: "CBMOOC1896",
    date: new Date("2024-07-01"),
    category: "course",
    skills: ["Cybersecurity Fundamentals", "Network Security", "Threat Intelligence"],
  },
];

export function CertificatesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  // Function to render certificate card
  const renderCertificateCard = (certificate: Certificate) => (
    <motion.div
      key={certificate.id}
      variants={itemVariants}
      className="bg-slate-900/50 hover:bg-slate-900/70 backdrop-blur-sm border border-slate-800/60 hover:border-cyan-500/20 rounded-xl p-5 transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]"
    >
      <div className="flex flex-col h-full">
        <div className="mb-2 flex justify-between items-start">
          <div className="inline-block px-3 py-1 mb-2 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            {certificate.category.charAt(0).toUpperCase() + certificate.category.slice(1)}
          </div>
          <div className="text-sm text-gray-400">{formatDate(certificate.date)}</div>
        </div>
        <h3 className="text-lg font-semibold mb-2 theme-gradient-text">
          {certificate.title}
        </h3>
        <p className="text-sm text-gray-300 mb-4">{certificate.organization}</p>
        {certificate.credentialId && (
          <p className="text-xs text-gray-400 mb-2">
            <span className="font-semibold">Credential ID:</span> {certificate.credentialId}
          </p>
        )}
        {certificate.skills && certificate.skills.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {certificate.skills.map((skill, index) => (
              <span key={index} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-cyan-500/10 hover:border-cyan-500/30 transition-colors">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
      {certificate.link && (
        <div className="mt-4">
          <Button asChild variant="outline" size="sm" className="bg-transparent text-cyan-400 border-cyan-500/30 hover:bg-cyan-950/30 hover:text-cyan-300">
            <Link href={certificate.link} target="_blank">
              View <ExternalLink className="ml-2 h-3 w-3" />
            </Link>
          </Button>
        </div>
      )}
    </motion.div>
  );

  // Function to render hackathon certificates in a linear format
  const renderHackathonCertificates = (hackathonCertificates: Certificate[]) => (
    <div className="bg-slate-900/60 border border-slate-800/60 rounded-lg p-4 md:p-8">
      <h3 className="text-xl font-semibold mb-6 theme-gradient-text border-b border-slate-800 pb-4">
        Hackathon Participation & Achievements
      </h3>
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/30 via-blue-500/30 to-cyan-500/30 ml-3"></div>
        <div className="space-y-8">
          {hackathonCertificates.map((certificate) => (
            <motion.div
              key={certificate.id}
              variants={itemVariants}
              className="flex items-start ml-2"
            >
              {/* Timeline dot */}
              <div className="relative">
                <div className="h-6 w-6 rounded-full border-2 border-cyan-500 bg-slate-950 flex items-center justify-center -ml-3 z-10 shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  <div className="h-2 w-2 rounded-full bg-cyan-400"></div>
                </div>
              </div>
              <div className="ml-6 flex-grow bg-slate-900/50 p-4 rounded-lg border border-slate-800/60 hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                  <h4 className="text-base font-medium theme-gradient-text">{certificate.title}</h4>
                  <span className="text-sm text-slate-400 whitespace-nowrap">{formatDate(certificate.date)}</span>
                </div>
                <p className="text-sm text-slate-300 mb-2">{certificate.organization}</p>
                {certificate.credentialId && (
                  <p className="text-xs text-slate-500 mb-2">
                    <span className="font-semibold">Credential ID:</span> {certificate.credentialId}
                  </p>
                )}
                {certificate.skills && certificate.skills.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {certificate.skills.map((skill, index) => (
                      <span key={index} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-cyan-500/10 hover:border-cyan-500/30 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                {certificate.link && (
                  <div className="mt-3">
                    <Button asChild variant="outline" size="sm" className="bg-transparent h-8 text-cyan-400 border-cyan-500/30 hover:bg-cyan-950/30 hover:text-cyan-300">
                      <Link href={certificate.link} target="_blank">
                        View Certificate <ExternalLink className="ml-2 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="certificates" className="py-12 md:py-20 relative overflow-x-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-cyan-950/10 to-slate-950 opacity-50"></div>
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-cyan-900/5 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-cyan-900/5 to-transparent"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-12 md:mb-16 relative">
          {/* Decorative element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl opacity-30"></div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-4 theme-gradient-text relative z-10"
          >
            Certificates & Achievements
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-3xl mx-auto text-sm md:text-base relative z-10"
          >
            Showcasing my technical certifications, research contributions, and hackathon achievements.
          </motion.p>
        </div>

        <Tabs defaultValue="all" className="max-w-6xl mx-auto">
          {/* Change the TabsList style to match the theme */}
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-7 mb-8 bg-slate-900/60 border border-slate-800/60 rounded-lg p-1 backdrop-blur-sm">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="hackathon"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              Hackathons
            </TabsTrigger>
            <TabsTrigger
              value="research"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              Research
            </TabsTrigger>
            <TabsTrigger
              value="industry"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              Industry
            </TabsTrigger>
            <TabsTrigger
              value="course"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              Courses
            </TabsTrigger>
            <TabsTrigger
              value="open-source"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              Open Source
            </TabsTrigger>
            <TabsTrigger
              value="conference"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-600/20 data-[state=active]:text-white"
            >
              Conferences
            </TabsTrigger>
          </TabsList>

          {/* All Certificates */}
          <TabsContent value="all">
            <motion.div
              ref={ref}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {certificates.map(renderCertificateCard)}
            </motion.div>
          </TabsContent>

          {/* Hackathon Certificates in Timeline Format */}
          <TabsContent value="hackathon">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
            >
              {renderHackathonCertificates(certificates.filter(cert => cert.category === "hackathon"))}
            </motion.div>
          </TabsContent>

          {/* Filtered Certificates for other categories */}
          {["research", "industry", "course", "open-source", "conference"].map((category) => (
            <TabsContent key={category} value={category}>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {certificates
                  .filter((cert) => cert.category === category)
                  .map(renderCertificateCard)}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
