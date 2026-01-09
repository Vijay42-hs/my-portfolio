"use client";

import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Github, Linkedin, Mail, Cpu, Database, Activity } from 'lucide-react';

// --- YOUR DATA ---
const PORTFOLIO_DATA = {
  name: "Vijay Adithya V",
  title: "AI & NLP Developer",
  about: "Aspiring developer specializing in Natural Language Processing and Generative AI. I build intelligent agents, automated workflows, and data-driven applications.",
  projects: [
    { 
      title: "Generative AI Agent", 
      desc: "A RAG-based system using Google GenAI SDK for intelligent information retrieval.", 
      tech: "Python, LLMs, RAG" 
    },
    { 
      title: "Tanglish-to-Code Model", 
      desc: "An NLP model capable of translating vernacular language into executable Pandas code.", 
      tech: "Deep Learning, Seq2Seq" 
    },
    { 
      title: "Smart Transit Tracker", 
      desc: "Real-time 'Where is my Bus' application for tracking public transportation.", 
      tech: "App Dev, API Integration" 
    },
    { 
      title: "IoT Motion System", 
      desc: "Hardware integration project using Arduino and MPU6050 sensors for motion detection.", 
      tech: "C++, Hardware Sensors" 
    }
  ],
  skills: [
    "Python & Scikit-learn", 
    "NLP (Spacy/NLTK)", 
    "Deep Learning", 
    "Pandas",
    "SQl",
    "Numpy",
    "transformers",
    "NoSQL (MongoDB)", 
    "Data Viz (Plotly)"
  ],
  links: {
    github: "https://github.com/settings/profile",
    linkedin: "https://www.linkedin.com/in/vijay-adithya-75000431a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    email: "vijayadithya609@gmail.com"
  }
};

// --- DEFINING TYPES TO FIX YOUR ERROR ---
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// --- Glass Card Component ---
const GlassCard = ({ children, className = "", delay = 0 }: GlassCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className={`backdrop-blur-md bg-black/40 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)] rounded-2xl p-6 ${className}`}
  >
    {children}
  </motion.div>
);

export default function Portfolio() {
  // --- CURSOR WAVE LOGIC ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12 font-sans overflow-hidden relative selection:bg-purple-500 selection:text-white">
      
      {/* --- THE PURPLE CURSOR WAVE --- */}
      <motion.div 
        className="fixed top-0 left-0 w-[300px] h-[300px] bg-purple-600 rounded-full mix-blend-screen pointer-events-none filter blur-[80px] opacity-40 z-0"
        style={{ x: springX, y: springY }}
      />

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        
        {/* Header Section */}
        <GlassCard className="text-center py-16 border-t-4 border-t-purple-500">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-purple-400 mb-4 tracking-tight"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            {PORTFOLIO_DATA.name}
          </motion.h1>
          <p className="text-xl text-purple-200/80 mb-6 font-light">{PORTFOLIO_DATA.title}</p>
          <p className="max-w-xl mx-auto text-gray-400 leading-relaxed">{PORTFOLIO_DATA.about}</p>
          
          <div className="flex justify-center gap-4 mt-8">
            {[
               { icon: <Github size={20} />, href: PORTFOLIO_DATA.links.github },
               { icon: <Linkedin size={20} />, href: PORTFOLIO_DATA.links.linkedin },
               { icon: <Mail size={20} />, href: PORTFOLIO_DATA.links.email }
            ].map((item, i) => (
              <a key={i} href={item.href} target="_blank" rel="noopener noreferrer">
                  <motion.button 
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(168, 85, 247, 0.3)" }} 
                    className="p-3 rounded-full bg-white/5 border border-white/10 text-purple-300 hover:text-white transition-colors"
                  >
                      {item.icon}
                  </motion.button>
              </a>
            ))}
          </div>
        </GlassCard>

        {/* Projects Grid */}
        <div>
           <motion.h2 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-2xl font-bold mb-6 ml-2 text-purple-400 flex items-center gap-2"
           >
            <Cpu size={24} /> Key Projects
           </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">
            {PORTFOLIO_DATA.projects.map((project, index) => (
                <GlassCard key={index} delay={0.2 + (index * 0.1)} className="hover:bg-purple-900/20 transition-colors group cursor-pointer hover:border-purple-500/50">
                    <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors">{project.title}</h3>
                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">{project.desc}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <Activity size={14} className="text-purple-500" />
                        <span className="text-xs font-mono text-purple-300/80 uppercase tracking-wider">
                            {project.tech}
                        </span>
                    </div>
                </GlassCard>
            ))}
            </div>
        </div>

        {/* Skills Section */}
        <GlassCard delay={0.6} className="mt-8">
          <h2 className="text-2xl font-bold mb-6 text-purple-400 flex items-center gap-2">
            <Database size={24}/> Technical Arsenal
          </h2>
          <div className="flex flex-wrap gap-3">
            {PORTFOLIO_DATA.skills.map((skill, i) => (
              <motion.span 
                key={i}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(168, 85, 247, 0.4)", color: "#fff" }}
                className="px-4 py-2 rounded-full bg-white/5 border border-purple-500/20 text-sm font-medium text-gray-300 transition-all cursor-default hover:border-purple-400"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </GlassCard>
        
        <footer className="text-center text-gray-600 text-sm pt-8 pb-4">
            <p>© 2026 Built with Next.js & Tailwind</p>
        </footer>

      </div>
    </main>
  );
}