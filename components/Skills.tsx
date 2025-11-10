'use client'

import { motion } from 'framer-motion'
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaPhp, 
  FaDatabase, 
  FaGitAlt,
  FaShieldAlt,
  FaLaptopCode,
  FaServer,
  FaCode,
  FaTerminal
} from 'react-icons/fa'
import { 
  SiNextdotjs, 
  SiTailwindcss, 
  SiTypescript, 
  SiPython, 
  SiCplusplus,
  SiMysql, 
  SiIntellijidea, 
  SiPycharm, 
  SiFigma, 
  SiNodedotjs
} from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'
import { TbBrandCpp } from 'react-icons/tb'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <FaCode />,
      skills: [
        { name: 'Python', icon: <SiPython />, color: '#3776AB' },
        { name: 'C/C++', icon: <TbBrandCpp />, color: '#00599C' },
      ]
    },
    {
      title: 'Frontend Development',
      icon: <FaLaptopCode />,
      skills: [
        { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
        { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
        { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
        { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
        { name: 'React', icon: <FaReact />, color: '#61DAFB' },
        { name: 'Next.js', icon: <SiNextdotjs />, color: '#000000' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      ]
    },
    {
      title: 'Backend Development',
      icon: <FaServer />,
      skills: [
        { name: 'PHP', icon: <FaPhp />, color: '#777BB4' },
        { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
      ]
    },
    {
      title: 'Tools & Software',
      icon: <FaShieldAlt />,
      skills: [
        { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
        { name: 'VS Code', icon: <VscCode />, color: '#007ACC' },
        { name: 'IntelliJ IDEA', icon: <SiIntellijidea />, color: '#000000' },
        { name: 'PyCharm', icon: <SiPycharm />, color: '#000000' },
        { name: 'Terminal', icon: <FaTerminal />, color: '#4D4D4D' },
        { name: 'Figma', icon: <SiFigma />, color: '#F24E1E' },
      ]
    }
  ]

  return (
    <section id="skills" className="py-24 bg-navy">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-blue-500">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-4">
            Technologies and tools I use to build modern digital experiences
          </p>
        </motion.div>

        <div className="space-y-16 max-w-4xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-blue-500 text-xl">
                  {category.icon}
                </span>
                <h3 className="text-2xl font-semibold text-white">
                  {category.title}
                </h3>
                <div className="h-[1px] bg-blue-900 flex-grow ml-4"></div>
              </div>
              
              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.2 + (skillIndex * 0.05) 
                    }}
                    className="flex items-center justify-center"
                  >
                    <motion.div
                      className="group relative"
                      whileHover={{ y: -5 }}
                    >
                      <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-lg bg-navy/60 border border-blue-900/50 hover:border-blue-500/50 transition-all">
                        <div
                          style={{ color: skill.color }}
                          className="text-2xl md:text-3xl transition-all"
                        >
                          {skill.icon}
                        </div>
                      </div>
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-blue-900/80 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 whitespace-nowrap transition-all">
                        {skill.name}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-blue-900/30 border border-blue-900/50 rounded-lg py-3 px-6 text-gray-400 text-sm">
            Continuously learning and adding new technologies to my skillset
          </div>
        </motion.div>
      </div>
    </section>
  )
}
