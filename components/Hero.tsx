'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { FaArrowDown, FaGithub, FaLinkedin } from 'react-icons/fa';
import { useEffect, useState, useRef } from 'react';
import Canvas3D from './Canvas3D';
import Laptop3D from './Laptop3D';

export default function Hero() {
  const [typingComplete, setTypingComplete] = useState(false);
  const [text, setText] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // For parallax effect
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse tracking for 3D effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typing effect
  useEffect(() => {
    const roles = [
      'Full-Stack Developer',
      'Computer Science Student',
      'Cybersecurity Enthusiast'
    ];
    
    let currentRole = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let pauseTime = 1000;
    
    const typeWriter = () => {
      const currentText = roles[currentRole];
      
      if (isDeleting) {
        setText(currentText.substring(0, currentCharIndex - 1));
        currentCharIndex--;
        typingSpeed = 50;
      } else {
        setText(currentText.substring(0, currentCharIndex + 1));
        currentCharIndex++;
        typingSpeed = 100;
      }
      
      if (!isDeleting && currentCharIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = pauseTime;
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentRole = (currentRole + 1) % roles.length;
      }
      
      setTimeout(typeWriter, typingSpeed);
    };
    
    const timer = setTimeout(() => {
      typeWriter();
      setTypingComplete(true);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Animation variants
  const backgroundVariants = {
    animate: {
      backgroundPosition: ['0% 0%', '100% 100%'],
      transition: {
        duration: 20,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'reverse' as const
      }
    }
  };

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.2,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };
  
  return (
    <section 
      ref={ref}
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy"
    >
      {/* 3D Canvas Background */}
      <Canvas3D />
      
      {/* Animated background with 3D layers */}
      <motion.div 
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'reverse'
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #3b82f6 10%, transparent 50%), radial-gradient(circle at 20% 20%, #60a5fa 5%, transparent 30%), radial-gradient(circle at 80% 80%, #2563eb 15%, transparent 40%)',
          backgroundSize: '200% 200%',
          filter: 'blur(40px)'
        }}
      />
      
      {/* Floating 3D geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating cubes with 3D effect */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-blue-400/20"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              transform: `perspective(1000px) rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)`,
            }}
            animate={{
              y: [0, -30, 0],
              rotateZ: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-blue-500/10 to-transparent backdrop-blur-sm rounded-lg" />
          </motion.div>
        ))}
        
        {/* Animated circles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute rounded-full bg-gradient-to-br from-sky-400/20 to-blue-600/20 backdrop-blur-sm"
            style={{
              width: `${50 + i * 30}px`,
              height: `${50 + i * 30}px`,
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
              transform: `perspective(1000px) translateZ(${i * 20}px)`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 20, 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgMmgydi0yaC0ydjJ6bTIgMmgydjJoLTJ2LTJ6bS0yIDJoMnYyaC0ydi0yem0tNCA0aDJ2LTJoLTJ2MnptMC0xNmgydjJoLTJ2LTJ6bS0yIDEwaDJ2MmgtMnYtMnptLTIgNGgydjJoLTJ2LTJ6bTIgMmgydjJoLTJ2LTJ6bS0yLTJ2LTJoMnYyaC0yem0tMi0yaDJ2LTJoLTJ2MnptMiAyaDJ2MmgtMnYtMnptLTItMTBoMnYyaC0ydi0yem0yIDJoMnYyaC0ydi0yeiI+PC9wYXRoPjwvZz48L2c+PC9zdmc+')] opacity-20" />

      <motion.div 
        style={{ y, opacity }}
        className="container mx-auto px-6 z-10 relative"
      >
        {/* Layout with content on left and Laptop on right */}
        <div className="grid lg:grid-cols-[1.2fr,1fr] gap-12 items-center min-h-[600px]">
          {/* Left Side - Main content */}
          <motion.div 
            className="flex flex-col items-center lg:items-start text-center lg:text-left relative order-2 lg:order-1 py-10"
          >
          {/* Name - Simple and Bold */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Mohammed El Ouazzani
            </h1>
          </motion.div>
          
          {/* Role - Static Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mb-6"
          >
            <p className="text-xl md:text-2xl text-blue-300 font-light">
              I am a <span className="font-medium text-blue-200">{text || 'Computer Science Student'}</span>
              {text && <span className="animate-blink">|</span>}
            </p>
          </motion.div>
          
          {/* Subtitle */}
          <motion.p 
            className="text-base md:text-lg text-gray-300 max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            I build elegant, responsive, and high-performance web applications with a focus on creating seamless user experiences.
          </motion.p>
          
          {/* CTA buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <a 
              href="/CV_Mohammed_El_Ouazzani.pdf"
              target="_blank"
              rel="noopener noreferrer" 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transform transition-all hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2"
            >
              Preview CV
            </a>
            <a 
              href="#projects" 
              className="px-8 py-4 border-2 border-gray-600 text-gray-300 hover:border-blue-500 hover:text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
            >
              View Projects
            </a>
          </motion.div>
          
          {/* Social links */}
          <motion.div 
            className="flex gap-6 mb-16 justify-center lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <a 
              href="https://github.com/MElouazzani" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors transform hover:scale-110"
              aria-label="GitHub"
            >
              <FaGithub size={28} />
            </a>
            <a 
              href="https://linkedin.com/in/mohammed-el-ouazzani" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={28} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side - 3D Laptop */}
        <motion.div
          className="hidden lg:flex items-center justify-center h-[600px] order-1 lg:order-2"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Laptop3D />
        </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
