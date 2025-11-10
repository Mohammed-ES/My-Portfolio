'use client'

import { motion } from 'framer-motion'
import { FaUser, FaGraduationCap, FaCode, FaShieldAlt } from 'react-icons/fa'

export default function About() {
  const technologies = [
    'HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'PHP', 'MySQL', 'Git', 'Python', 'Node.js', 'TypeScript', 'Tailwind CSS'
  ]

  return (
    <section id="about" className="py-24 bg-navy">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-blue-500">Me</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 bg-navy/30 backdrop-blur-sm p-8 rounded-xl border border-blue-900/30"
          >
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I&apos;m Mohammed El Ouazzani, a dedicated 1st-year Computer Science student with a passion 
                for creating innovative digital solutions and exploring the fascinating world of cybersecurity.
                My journey in technology started with curiosity and has evolved into a commitment to excellence.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                Currently focused on mastering modern web development technologies while building a strong foundation
                in cybersecurity practices. I believe in creating solutions that are not only functional and elegant
                but also secure and privacy-respecting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="p-5 rounded-lg border border-blue-900/30 bg-navy/50 backdrop-blur-sm"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-blue-500 text-xl">
                    <FaGraduationCap />
                  </div>
                  <h3 className="text-white font-medium">Education</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Computer Science student with focus on web development and information security principles.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="p-5 rounded-lg border border-blue-900/30 bg-navy/50 backdrop-blur-sm"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-blue-500 text-xl">
                    <FaCode />
                  </div>
                  <h3 className="text-white font-medium">Development</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Crafting clean, efficient code and responsive designs for modern web applications.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="p-5 rounded-lg border border-blue-900/30 bg-navy/50 backdrop-blur-sm"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-blue-500 text-xl">
                    <FaShieldAlt />
                  </div>
                  <h3 className="text-white font-medium">Security</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Prioritizing security practices and data protection in all development projects.
                </p>
              </motion.div>
            </div>
            
            <div className="mt-10 text-center">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-gray-300 italic"
              >
                &quot;Always learning, always growing, always securing the digital future.&quot;
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
