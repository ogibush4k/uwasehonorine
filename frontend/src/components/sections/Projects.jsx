import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiExternalLink, FiGithub, FiFilter } from 'react-icons/fi'

// Sample projects data — replace with your real projects
const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce platform with cart, payments, admin dashboard, and real-time inventory management.',
    tags: ['React', 'Node.js', 'MySQL', 'Stripe'],
    category: 'fullstack',
    color: '#38bdf8',
    emoji: '🛒',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 2,
    title: 'Healthcare Management App',
    description:
      'Patient records system with appointment booking, doctor dashboards, and secure data encryption.',
    tags: ['React', 'Express', 'MongoDB', 'JWT'],
    category: 'fullstack',
    color: '#0ea5e9',
    emoji: '🏥',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 3,
    title: 'Creative Agency Website',
    description:
      'Modern agency landing page with smooth animations, 3D elements, and a fully responsive design.',
    tags: ['React', 'Framer Motion', 'Three.js', 'CSS'],
    category: 'frontend',
    color: '#7dd3fc',
    emoji: '✨',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 4,
    title: 'Brand Identity Design',
    description:
      'Complete brand identity package including logo, color system, typography, and marketing materials.',
    tags: ['Figma', 'Illustrator', 'Photoshop'],
    category: 'design',
    color: '#bae6fd',
    emoji: '🎨',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 5,
    title: 'Task Management API',
    description:
      'RESTful API with authentication, task CRUD, team collaboration, file uploads, and email notifications.',
    tags: ['Node.js', 'Express', 'MySQL', 'Nodemailer'],
    category: 'backend',
    color: '#38bdf8',
    emoji: '⚙️',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    id: 6,
    title: 'Portfolio UI Kit',
    description:
      'A reusable Figma component library for portfolio websites with 50+ components and 4 color themes.',
    tags: ['Figma', 'UI Design', 'Design System'],
    category: 'design',
    color: '#0ea5e9',
    emoji: '💎',
    github: 'https://github.com',
    live: 'https://example.com',
  },
]

// Filter categories
const categories = [
  { label: 'All', value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Design', value: 'design' },
]

// Single project card
function ProjectCard({ project, delay }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      layout
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card border border-sky-400/10 p-6 flex flex-col gap-4 relative overflow-hidden cursor-pointer group"
      style={{
        transition: 'all 0.4s ease',
        borderColor: hovered ? `${project.color}30` : undefined,
        boxShadow: hovered ? `0 0 40px ${project.color}15` : undefined,
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {/* Glow corner */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
        style={{ background: project.color }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between">
        {/* Emoji icon */}
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{ background: `${project.color}15`, border: `1px solid ${project.color}25` }}
        >
          {project.emoji}
        </div>

        {/* Action links */}
        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-sky-300/60 hover:text-sky-300 transition-colors border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <FiGithub size={14} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-sky-300/60 hover:text-sky-300 transition-colors border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <FiExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-white font-semibold font-display text-lg leading-tight">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sky-100/55 text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full text-xs font-mono"
            style={{
              background: `${project.color}12`,
              color: project.color,
              border: `1px solid ${project.color}25`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-sky-400/50" />
            <span className="text-sky-400 text-sm font-mono tracking-widest uppercase">Portfolio</span>
            <div className="w-8 h-px bg-sky-400/50" />
          </div>
          <h2 className="section-title text-white">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-sky-100/50 mt-4 max-w-xl mx-auto">
            A selection of work I've built — from full-stack apps to beautiful designs.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <FiFilter className="text-sky-400/50 self-center" size={14} />
          {categories.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActiveFilter(value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === value
                  ? 'bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                  : 'glass-card border border-sky-400/15 text-sky-300/70 hover:text-sky-300 hover:border-sky-400/30'
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                delay={i * 0.08}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View more CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass-card border border-sky-400/20 px-8 py-3 text-sky-300 hover:text-sky-200 hover:border-sky-400/40 rounded-full transition-all text-sm font-medium"
          >
            <FiGithub size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
