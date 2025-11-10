'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [headerVisible, setHeaderVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(
    scrollY, 
    [0, 50], 
    [0.95, 1]
  )
  
  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 7, 45, 0.1)", "rgba(0, 7, 45, 0.85)"]
  )
  
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  // Handle scroll to hide/show header and update active section
  useEffect(() => {
    const handleScroll = () => {
      // Hide header when scrolling down, show when scrolling up
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHeaderVisible(false)
      } else {
        setHeaderVisible(true)
      }
      setLastScrollY(currentScrollY)
      
      // Apply scroll status for styling
      if (currentScrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [lastScrollY])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      style={{ 
        opacity: headerOpacity,
        backgroundColor: headerBackground,
      }}
      animate={{ 
        y: headerVisible ? 0 : -100,
      }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 w-full backdrop-blur-lg text-white z-50 ${
        isScrolled ? 'shadow-lg shadow-navy/10' : ''
      }`}
    >
      <nav className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-xl font-bold cursor-pointer bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-secondary-blue"
            onClick={() => scrollToSection('#home')}
          >
            Portfolio
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item, index) => {
              const isActive = item.name.toLowerCase() === activeSection || 
                (activeSection === 'home' && index === 0);
              return (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  whileHover={{ 
                    scale: 1.05,
                    color: 'rgb(96, 165, 250)',
                    y: -2
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="relative py-2 px-2 text-sm font-medium"
                >
                  <span className={`${
                    isActive 
                      ? 'text-transparent bg-gradient-to-r from-blue-400 to-secondary-blue bg-clip-text' 
                      : 'text-gray-300'
                  }`}>
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-secondary-blue rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-xl"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-blue-gray pt-4"
          >
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left py-2 hover:text-gold transition-colors"
              >
                {item.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}
