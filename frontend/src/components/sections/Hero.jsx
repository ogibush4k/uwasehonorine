import React, { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import SplineBackground from '../3d/SplineBackground'
import FloatingParticles from '../3d/FloatingParticles'
import heroPhoto from '../../assets/hero-photo.jpg'

// Mouse parallax hook
function useMouseParallax() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const handleMouse = (e) => {
      // Normalize to -1 to 1 range
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      x.set(nx)
      y.set(ny)
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [x, y])

  return { x, y }
}

export default function Hero() {
  const { x: mouseX, y: mouseY } = useMouseParallax()
  const [scrollY, setScrollY] = useState(0)

  // Parallax transforms based on mouse
  const imgX = useTransform(mouseX, [-1, 1], [-20, 20])
  const imgY = useTransform(mouseY, [-1, 1], [-15, 15])
  const glowX = useTransform(mouseX, [-1, 1], [30, 70])
  const glowY = useTransform(mouseY, [-1, 1], [30, 70])

  // Fade out on scroll
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const heroOpacity = Math.max(0, 1 - scrollY / 400)

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Layer 1: Spline 3D Background ── */}
      <SplineBackground />

      {/* ── Layer 2: Floating particles ── */}
      <FloatingParticles count={25} />

      {/* ── Layer 3: Hero photo (floating, behind text) ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-end pr-[5%] pointer-events-none"
        style={{ x: imgX, y: imgY, opacity: heroOpacity }}
      >
        {/* Photo container with magical effects */}
        <motion.div
          className="relative"
          animate={{
            y: [0, -18, 0],
            rotate: [0, 1.5, -1, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Outer glow ring */}
          <motion.div
            className="absolute -inset-6 rounded-full blur-2xl"
            style={{
              background: 'radial-gradient(circle, rgba(56,189,248,0.4) 0%, transparent 70%)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Light rays */}
          <motion.div
            className="absolute -inset-12 rounded-full opacity-20"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, rgba(56,189,248,0.4) 10%, transparent 20%)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />

          {/* Photo itself */}
          <div className="relative w-[300px] h-[380px] md:w-[380px] md:h-[480px] rounded-3xl overflow-hidden">
            {/* Blue/dark overlay for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-tl from-[#020b18]/70 via-[#020b18]/30 to-transparent z-10" />
            <img
              src={heroPhoto}
              alt="Uwase Honorine"
              className="w-full h-full object-cover object-top"
              style={{ filter: 'brightness(0.9) saturate(1.1)' }}
            />
            {/* Bottom glow */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020b18]/80 to-transparent z-10" />
          </div>

          {/* Floating badge */}
          <motion.div
            className="absolute -bottom-4 -left-8 glass-card px-4 py-2.5 z-20 border border-sky-400/20"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <p className="text-sky-300 text-xs font-mono">✦ Available for hire</p>
          </motion.div>

          {/* Floating experience badge */}
          <motion.div
            className="absolute -top-4 -right-8 glass-card px-4 py-2.5 z-20 border border-sky-400/20"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <p className="text-white text-sm font-bold">3+</p>
            <p className="text-sky-300/70 text-xs">Years Exp.</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Layer 4: Hero text content (front, always readable) ── */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16"
        style={{ opacity: heroOpacity }}
      >
        <div className="max-w-2xl">
          {/* Greeting badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 border border-sky-400/20"
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sky-300 text-sm font-mono">Hello👋</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="section-title text-white mb-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            I'm{' '}
            <span className="gradient-text glow-text">Honorine</span>
            <br />
            <span className="gradient-text">Uwase</span>
          </motion.h1>

          {/* Animated role */}
          <motion.div
            className="text-xl md:text-2xl text-sky-200/80 mb-6 font-body"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-white/60">I am a </span>
            <TypeAnimation
              sequence={[
                'Software Engineer',   1800,
                'Web Designer',        1800,
                'Graphic Designer',    1800,
                'UI/UX Enthusiast',    1800,
                'Creative Developer',  1800,
              ]}
              wrapper="span"
              speed={50}
              className="text-sky-300 font-semibold"
              repeat={Infinity}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-sky-100/60 text-lg mb-10 leading-relaxed max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Crafting digital experiences that blend creativity with technology.
            Passionate about building beautiful, functional, and user-friendly solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="glow-btn"
            >
              View My Work ✨
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="glass-card px-8 py-3 text-sky-300 border border-sky-400/30 hover:border-sky-400 hover:text-sky-200 transition-all duration-300 rounded-full font-medium text-sm"
            >
              Get In Touch
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            {[
              { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
              { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: FiMail, href: 'mailto:uwasehonorine67@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass-card flex items-center justify-center text-sky-300 hover:text-sky-100 hover:border-sky-400/50 transition-all border border-white/10 rounded-xl"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                title={label}
              >
                <Icon size={18} />
              </motion.a>
            ))}

            <div className="w-px h-6 bg-white/10 mx-2" />
            <span className="text-sky-400/50 text-xs font-mono">Follow me</span>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sky-400/60 hover:text-sky-300 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <FiArrowDown size={16} />
      </motion.button>

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020b18] to-transparent pointer-events-none" />
    </section>
  )
}
