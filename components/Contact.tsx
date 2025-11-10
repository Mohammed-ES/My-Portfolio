'use client'

import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Contact() {

  return (
    <section id="contact" className="py-20 bg-navy relative overflow-hidden">
      {/* Background blur effect */}
      <div className="absolute left-1/4 top-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute right-1/4 bottom-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let&apos;s <span className="text-blue-500">Connect</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to collaborate on your next project? I&apos;d love to hear from you. Let&apos;s create 
            something amazing together.
          </p>
        </motion.div>

        {/* Contact Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Get in Touch</h3>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Whether you have a project in mind, want to discuss opportunities, or just want to say 
            hello, I&apos;m always open to connecting with fellow developers, designers, and innovators.
          </p>

          {/* Contact Cards - Styled like the image */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.a
              href="mailto:mohammedelouazzani.dev@gmail.com"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center bg-navy/50 border border-blue-900/40 rounded-lg p-6 text-left group transition-all"
            >
              <div className="bg-red-500 w-14 h-14 rounded-lg flex items-center justify-center mr-6 text-white text-2xl">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="text-white font-medium text-lg">Email</h4>
                <p className="text-gray-400 text-sm">mohammedelouazzani.dev@gmail.com</p>
              </div>
              <div className="ml-auto text-gray-600">→</div>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/elouazzani-mohammed-556b03343"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center bg-navy/50 border border-blue-900/40 rounded-lg p-6 text-left group transition-all"
            >
              <div className="bg-blue-500 w-14 h-14 rounded-lg flex items-center justify-center mr-6 text-white text-2xl">
                <FaLinkedin />
              </div>
              <div>
                <h4 className="text-white font-medium text-lg">LinkedIn</h4>
                <p className="text-gray-400 text-sm">linkedin.com/in/elouazzani-mohammed</p>
              </div>
              <div className="ml-auto text-gray-600">→</div>
            </motion.a>

            <motion.a
              href="https://github.com/Mohammed-ES"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center bg-navy/50 border border-blue-900/40 rounded-lg p-6 text-left group transition-all"
            >
              <div className="bg-gray-700 w-14 h-14 rounded-lg flex items-center justify-center mr-6 text-white text-2xl">
                <FaGithub />
              </div>
              <div>
                <h4 className="text-white font-medium text-lg">GitHub</h4>
                <p className="text-gray-400 text-sm">github.com/Mohammed-ES</p>
              </div>
              <div className="ml-auto text-gray-600">→</div>
            </motion.a>

            <motion.div
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center bg-navy/50 border border-blue-900/40 rounded-lg p-6 text-left transition-all"
            >
              <div className="bg-green-500 w-14 h-14 rounded-lg flex items-center justify-center mr-6 text-white text-2xl">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="text-white font-medium text-lg">Location</h4>
                <p className="text-gray-400 text-sm">Safi, Morocco</p>
              </div>
            </motion.div>
          </div>

          {/* Availability Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-14 border border-green-700/30 bg-green-900/10 rounded-lg py-4 px-6 max-w-lg mx-auto"
          >
            <div className="flex items-center justify-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium">Available for new opportunities</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">
              Currently open to full-time positions and freelance projects
            </p>
          </motion.div>
        </motion.div>

        {/* Formulaire de contact supprimé comme demandé */}
      </div>
    </section>
  )
}
