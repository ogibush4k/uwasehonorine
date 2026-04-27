import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

// Creates a field of floating magical particles
export default function FloatingParticles({ count = 30, className = '' }) {
  // Generate random particle data (memoized so it doesn't change on re-render)
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 1,          // 1–5px
      x: Math.random() * 100,               // horizontal position %
      startY: 100 + Math.random() * 20,     // starts below screen
      duration: 8 + Math.random() * 12,     // animation speed
      delay: Math.random() * 10,            // stagger start
      opacity: 0.3 + Math.random() * 0.5,  // transparency
      drift: (Math.random() - 0.5) * 100,  // horizontal drift px
    }))
  }, [count])

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            background: `rgba(56, 189, 248, ${p.opacity})`,
            boxShadow: `0 0 ${p.size * 3}px rgba(56, 189, 248, 0.6)`,
          }}
          animate={{
            y: [`${p.startY}vh`, '-10vh'],
            x: [0, p.drift],
            opacity: [0, p.opacity, p.opacity, 0],
            scale: [0.5, 1, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
