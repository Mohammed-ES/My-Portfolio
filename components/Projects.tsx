'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaRegLightbulb, FaArrowRight, FaArrowLeft } from 'react-icons/fa'
import { SiPhp, SiTypescript, SiMysql, SiBootstrap, SiJavascript, SiHtml5, SiReact, SiNodedotjs, SiNextdotjs, SiTailwindcss, SiFramer, SiCss3, SiLaravel, SiVite } from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'
import Image from 'next/image'
import { useState } from 'react'
import React from 'react'

// Define the Project type
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  color: string;
}

// Technology icon mapping
const techIcons: {[key: string]: JSX.Element} = {
  'PHP': <SiPhp className="text-[#777BB3]" />,
  'TypeScript': <SiTypescript className="text-[#3178C6]" />,
  'MySQL': <SiMysql className="text-[#4479A1]" />,
  'Bootstrap': <SiBootstrap className="text-[#7952B3]" />,
  'JavaScript': <SiJavascript className="text-[#F7DF1E]" />,
  'HTML5': <SiHtml5 className="text-[#E34F26]" />,
  'Node.js': <SiNodedotjs className="text-[#339933]" />,
  'React': <SiReact className="text-[#61DAFB]" />,
  'Next.js': <SiNextdotjs className="text-[#000000]" />,
  'Tailwind CSS': <SiTailwindcss className="text-[#06B6D4]" />,
  'Framer Motion': <SiFramer className="text-[#0055FF]" />,
  'Laravel': <SiLaravel className="text-[#FF2D20]" />,
  'Vite': <SiVite className="text-[#646CFF]" />,
  'AI/ML': <TbBrandVscode className="text-[#0078D4]" />,
  'CSS': <SiCss3 className="text-[#1572B6]" />,
};

export default function Projects() {
  const [imageErrors, setImageErrors] = useState<{[key: number]: boolean}>({});
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: 'VehicSmart',
      description: 'Comprehensive full-stack vehicle fleet management system with real-time tracking',
      image: 'https://i.imgur.com/OeMCeTV.jpg',
      technologies: ['HTML5', 'JavaScript', 'CSS', 'PHP', 'MySQL'],
      githubUrl: 'https://github.com/Mohammed-ES/VehicSmart',
      color: 'from-blue-500 to-purple-500'
    },
    {
      id: 2,
      title: 'EduLearn_Platform',
      description: 'Digital productivity platform for efficient note-taking and organization',
      image: 'https://i.imgur.com/UqQMCwe.jpg',
      technologies: ['HTML5', 'JavaScript', 'CSS', 'PHP', 'MySQL'],
      githubUrl: 'https://github.com/Mohammed-ES/EduLearn_Platform',
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 3,
      title: 'SpeakTrans',
      description: 'Real-time speech translation application with multi-language support',
      image: 'https://i.imgur.com/fjk0Y8F.jpg',
      technologies: ['JavaScript', 'HTML5', 'CSS'],
      githubUrl: 'https://github.com/Mohammed-ES/SpeakTrans',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      title: 'CoursFlow Platform',
      description: 'Modern course management platform for online learning and education',
      image: 'https://i.imgur.com/xCovbXf.jpg',
      technologies: ['React', 'TypeScript', 'PHP', 'Laravel', 'Tailwind CSS', 'MySQL'],
      githubUrl: 'https://github.com/Mohammed-ES/CoursFlow_Platform',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      title: 'Portfolio',
      description: 'Modern, responsive portfolio website showcasing professional skills and projects',
      image: 'https://i.imgur.com/sQ1bHb8.jpg',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Framer Motion'],
      githubUrl: 'https://github.com/Mohammed-ES/Portfolio',
      color: 'from-indigo-500 to-blue-500'
    }
  ]);
  
  // État pour la pagination
  const [currentPage, setCurrentPage] = useState<number>(0);
  const projectsPerPage = 2; // 2 projets par page comme dans le screenshot
  const totalPages = Math.ceil(projects.length / projectsPerPage);
  
  // Effet de parallaxe avec Framer Motion
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  
  // Projets à afficher sur la page actuelle
  const displayedProjects = projects.slice(
    currentPage * projectsPerPage, 
    (currentPage + 1) * projectsPerPage
  );

  // Calculer le nombre total de technologies uniques
  const uniqueTechnologies = new Set(projects.flatMap(p => p.technologies)).size;

  return (
    <section id="projects" className="py-28 bg-gradient-to-b from-[#0f172a] to-[#1e293b] relative overflow-hidden">
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="text-transparent bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text">My Projects</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            A collection of projects showcasing technical expertise, creative problem-solving, and passion for innovation
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 relative max-w-7xl mx-auto">
          
          {/* Utiliser les projets de la page courante */}
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-[#1e293b] rounded-2xl shadow-2xl overflow-hidden group border border-gray-700/50 hover:border-sky-500/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-96 bg-gray-800 overflow-hidden">
                {/* Project image */}
                {project.image && !imageErrors[project.id] ? (
                  <>
                    <Image 
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      onError={() => setImageErrors(prev => ({...prev, [project.id]: true}))}
                      priority={index === 0}
                    />
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                    <div className={`bg-gradient-to-r ${project.color} p-12 rounded-2xl text-white text-7xl shadow-2xl`}>
                      {techIcons[project.technologies[0]] || <FaRegLightbulb />}
                    </div>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-sky-400 mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-6 text-base leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.technologies.map((tech) => (
                    <motion.div
                      key={tech}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex items-center gap-2 bg-[#0f172a]/50 hover:bg-[#0f172a] px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-sky-400 transition-all duration-300 border border-gray-700/50 hover:border-sky-500/50"
                    >
                      <span className="text-lg">{techIcons[tech]}</span>
                      <span>{tech}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Action Button */}
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-sky-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 border border-gray-700/50 hover:border-sky-500"
                >
                  <FaGithub className="text-xl" /> 
                  <span>Code</span>
                  <FaExternalLinkAlt className="text-sm" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Contrôles de pagination */}
        <div className="flex justify-center mt-16">
          <div className="flex items-center space-x-4 bg-[#1e293b]/50 backdrop-blur-sm px-6 py-3 rounded-full border border-gray-700/50">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
              disabled={currentPage === 0}
              className={`p-2 rounded-full ${currentPage === 0 ? 'text-gray-600 cursor-not-allowed' : 'text-sky-400 hover:bg-sky-400/10'} transition-all duration-300`}
            >
              <FaArrowLeft />
            </motion.button>
            
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(i)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    currentPage === i 
                      ? 'bg-sky-500 text-white' 
                      : 'hover:bg-gray-700 text-gray-400'
                  }`}
                >
                  {i + 1}
                </motion.button>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
              disabled={currentPage === totalPages - 1}
              className={`p-2 rounded-full ${currentPage === totalPages - 1 ? 'text-gray-600 cursor-not-allowed' : 'text-sky-400 hover:bg-sky-400/10'} transition-all duration-300`}
            >
              <FaArrowRight />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
