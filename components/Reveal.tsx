'use client'

import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, className }: { children: React.ReactNode, className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className="scroll-reveal" initial="hidden" whileInView="visible"
    viewport={{ once: false, amount: 'some', margin: '-8px 0px -8px 0px' }}>
    <motion.div className={className} variants={{
      hidden: { opacity: 0, y: 52, transition: { duration: 0.18 } },
      visible: { opacity: 1, y: 0 },
    }} transition={{ duration: reduced ? 0 : 0.84, ease: [0.22, 0.8, 0.22, 1] }}>
      {children}
    </motion.div>
  </motion.div>
}
