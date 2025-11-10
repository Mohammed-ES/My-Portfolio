'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { 
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, 
  SiTailwindcss, SiPython, SiDocker, SiGit, SiFigma,
  SiMongodb, SiPostgresql, SiFirebase, SiVercel
} from 'react-icons/si';
import { FaShieldAlt, FaLock, FaPalette, FaMobileAlt, FaServer, FaCode } from 'react-icons/fa';

export default function Laptop3D() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentCategory, setCurrentCategory] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 100,
        y: (e.clientY - window.innerHeight / 2) / 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Categories of skills with icons
  const categories = [
    {
      title: 'Frontend Development',
      icon: FaCode,
      color: 'from-blue-500 to-cyan-500',
      items: [
        { Icon: SiReact, name: 'React', color: '#61DAFB' },
        { Icon: SiNextdotjs, name: 'Next.js', color: '#ffffff' },
        { Icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
        { Icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
      ]
    },
    {
      title: 'Backend & Database',
      icon: FaServer,
      color: 'from-green-500 to-emerald-500',
      items: [
        { Icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
        { Icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
        { Icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
        { Icon: SiFirebase, name: 'Firebase', color: '#FFCA28' },
      ]
    },
    {
      title: 'Security & DevOps',
      icon: FaShieldAlt,
      color: 'from-red-500 to-orange-500',
      items: [
        { Icon: FaLock, name: 'Security', color: '#DC2626' },
        { Icon: SiDocker, name: 'Docker', color: '#2496ED' },
        { Icon: SiGit, name: 'Git', color: '#F05032' },
        { Icon: SiVercel, name: 'Vercel', color: '#ffffff' },
      ]
    },
    {
      title: 'UI/UX Design',
      icon: FaPalette,
      color: 'from-purple-500 to-pink-500',
      items: [
        { Icon: SiFigma, name: 'Figma', color: '#F24E1E' },
        { Icon: FaPalette, name: 'Design', color: '#8B5CF6' },
        { Icon: FaMobileAlt, name: 'Responsive', color: '#EC4899' },
        { Icon: SiTailwindcss, name: 'CSS', color: '#06B6D4' },
      ]
    },
  ];

  // Auto-rotate categories
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCategory((prev) => (prev + 1) % categories.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [categories.length]);

  const currentCat = categories[currentCategory];

  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center"
      style={{
        transform: `perspective(2500px) rotateY(${-20 + mousePosition.x * 0.5}deg) rotateX(${8 + -mousePosition.y * 0.4}deg) translateZ(0px)`,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, scale: 0.5, rotateY: -60, rotateX: 20 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotateY: -20,
        rotateX: 8,
      }}
      transition={{ 
        duration: 1.5, 
        ease: [0.34, 1.56, 0.64, 1],
        delay: 0.3
      }}
    >
      {/* Glowing aura around laptop */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 blur-3xl rounded-full scale-150 animate-pulse" 
           style={{ transform: 'translateZ(-100px)' }}
      />
      {/* Laptop Base */}
      <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
        {/* Laptop Screen */}
        <motion.div
          className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-t-2xl border-[6px] border-gray-700 shadow-2xl overflow-hidden"
          style={{
            width: '520px',
            height: '340px',
            transformOrigin: 'bottom',
            transformStyle: 'preserve-3d',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), inset 0 2px 4px rgba(255,255,255,0.1)',
          }}
          animate={{
            rotateX: [-1, 1.5, -1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Screen Bezel with metallic effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950 m-5 rounded-xl overflow-hidden shadow-inner">
            {/* Screen Content - Icons Display */}
            <div className="w-full h-full bg-gradient-to-br from-[#0a0a12] via-[#0f0f1a] to-[#050508] relative overflow-hidden flex items-center justify-center">
              {/* Animated background particles */}
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>

              {/* Category Title */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCategory}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.5 }}
                  className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20"
                >
                  <div className={`flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r ${currentCat.color} shadow-2xl`}>
                    <currentCat.icon className="text-white text-xl" />
                    <span className="text-white font-bold text-sm">{currentCat.title}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Icons Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCategory}
                  initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                  transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                  className="grid grid-cols-2 gap-8 p-8"
                >
                  {currentCat.items.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0, rotateZ: -180 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        rotateZ: 0,
                      }}
                      transition={{
                        delay: index * 0.15,
                        duration: 0.6,
                        ease: [0.34, 1.56, 0.64, 1]
                      }}
                      className="relative group"
                    >
                      {/* Icon Container */}
                      <motion.div
                        className="relative w-24 h-24 flex items-center justify-center rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/30 shadow-2xl"
                        whileHover={{ 
                          scale: 1.15, 
                          rotateZ: 5,
                          boxShadow: `0 0 30px ${item.color}40`,
                        }}
                        animate={{
                          y: [0, -8, 0],
                        }}
                        transition={{
                          y: {
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: index * 0.2,
                          }
                        }}
                      >
                        {/* Glowing background */}
                        <motion.div
                          className="absolute inset-0 rounded-2xl opacity-20"
                          style={{
                            background: `radial-gradient(circle, ${item.color} 0%, transparent 70%)`,
                          }}
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.2, 0.4, 0.2],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        
                        {/* Icon */}
                        <item.Icon 
                          className="text-5xl z-10 relative" 
                          style={{ color: item.color }}
                        />

                        {/* Shine effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent rounded-2xl"
                          animate={{
                            opacity: [0, 0.3, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.3,
                          }}
                        />
                      </motion.div>

                      {/* Label */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.3 }}
                        className="mt-3 text-center"
                      >
                        <span className="text-xs font-semibold text-gray-400">
                          {item.name}
                        </span>
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Progress dots */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                {categories.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`w-2 h-2 rounded-full cursor-pointer ${
                      index === currentCategory ? 'bg-blue-500' : 'bg-gray-600'
                    }`}
                    onClick={() => setCurrentCategory(index)}
                    animate={{
                      scale: index === currentCategory ? 1.5 : 1,
                    }}
                    whileHover={{ scale: 1.3 }}
                  />
                ))}
              </div>

              {/* Screen Glow */}
              <div className={`absolute inset-0 bg-gradient-to-t ${currentCat.color} opacity-10 pointer-events-none`}></div>
            </div>

            {/* Screen Reflection - Enhanced */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
            <div className={`absolute inset-0 bg-gradient-to-tl ${currentCat.color} opacity-5 pointer-events-none`}></div>
          </div>

          {/* Camera Notch with glow */}
          <motion.div 
            className="absolute top-3 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-950 rounded-full border border-gray-700 shadow-inner"
            animate={{
              boxShadow: [
                '0 0 5px rgba(59, 130, 246, 0.5)',
                '0 0 10px rgba(59, 130, 246, 0.8)',
                '0 0 5px rgba(59, 130, 246, 0.5)',
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-sm"></div>
          </motion.div>

          {/* Screen Shadow/Depth */}
          <div
            className="absolute inset-0 rounded-t-xl pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)',
            }}
          ></div>
        </motion.div>

        {/* Laptop Keyboard Base - More realistic */}
        <motion.div
          className="relative bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 rounded-b-2xl shadow-2xl border-t-2 border-gray-600"
          style={{
            width: '540px',
            height: '30px',
            marginTop: '-4px',
            transformStyle: 'preserve-3d',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5), inset 0 -2px 4px rgba(0,0,0,0.3)',
          }}
          animate={{
            boxShadow: [
              '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
              '0 15px 30px -5px rgba(59, 130, 246, 0.3)',
              '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
            ]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          {/* Keyboard Details - More realistic */}
          <div className="absolute inset-0 flex items-center justify-center gap-[3px] px-8">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-gray-950/60 rounded-sm shadow-inner"
                initial={{ opacity: 0.7 }}
                animate={{ 
                  opacity: [0.7, 0.9, 0.7],
                  backgroundColor: ['rgba(0,0,0,0.6)', 'rgba(20,20,30,0.7)', 'rgba(0,0,0,0.6)']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.05,
                }}
              />
            ))}
          </div>

          {/* Trackpad with glow */}
          <motion.div 
            className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-3 bg-gray-950/80 rounded border border-gray-700/50"
            animate={{
              boxShadow: [
                '0 0 5px rgba(59, 130, 246, 0.2)',
                '0 0 10px rgba(59, 130, 246, 0.4)',
                '0 0 5px rgba(59, 130, 246, 0.2)',
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
          
          {/* Brand logo area */}
          <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-3 h-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-40"></div>
        </motion.div>

        {/* Laptop Bottom Shadow - Enhanced 3D effect */}
        <motion.div
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-[540px] h-8 rounded-full"
          style={{ 
            background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.4) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 70%)',
            filter: 'blur(20px)',
            transform: 'translateX(-50%) translateZ(-100px) rotateX(90deg)',
          }}
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Floating Tech Icons - Simplified */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { icon: '<>', color: 'from-blue-400 to-blue-600', delay: 0, position: { left: '10%', top: '15%' } },
          { icon: '{}', color: 'from-green-400 to-green-600', delay: 0.5, position: { left: '85%', top: '25%' } },
          { icon: '[]', color: 'from-purple-400 to-purple-600', delay: 1, position: { left: '15%', top: '75%' } },
        ].map((item, i) => (
          <motion.div
            key={i}
            className={`absolute text-2xl font-bold bg-gradient-to-br ${item.color} bg-clip-text text-transparent opacity-40`}
            style={{
              left: item.position.left,
              top: item.position.top,
              filter: 'drop-shadow(0 0 8px currentColor)',
            }}
            animate={{
              y: [-20, 20, -20],
              rotate: [0, 180, 360],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      {/* Light Rays from Screen - Enhanced */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(139, 92, 246, 0.2) 30%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(40px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </motion.div>
  );
}
