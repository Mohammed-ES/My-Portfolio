'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa'
import { useState, useEffect } from 'react'

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-navy text-white py-8 relative border-t border-secondary-blue/20">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center space-x-6 mb-4"
        >
          <motion.a
            href="https://github.com/Mohammed-ES"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#3b82f6' }}
            whileTap={{ scale: 0.9 }}
            className="text-2xl hover:text-secondary-blue transition-colors"
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/elouazzani-mohammed-556b03343"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#3b82f6' }}
            whileTap={{ scale: 0.9 }}
            className="text-2xl hover:text-secondary-blue transition-colors"
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            href="mailto:mohammedelouazzani.dev@gmail.com"
            whileHover={{ scale: 1.2, color: '#3b82f6' }}
            whileTap={{ scale: 0.9 }}
            className="text-2xl hover:text-secondary-blue transition-colors"
          >
            <FaEnvelope />
          </motion.a>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-blue-gray/80 text-sm"
        >
          © 2025 Developed by Mohammed EL OUAZZANI. Built with Next.js, TypeScript, and Tailwind CSS.
        </motion.p>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-secondary-blue to-primary-blue text-white p-3 rounded-full shadow-lg hover:shadow-secondary-blue/25 transition-all z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaArrowUp />
        </motion.button>
      )}
    </footer>
  )
}
