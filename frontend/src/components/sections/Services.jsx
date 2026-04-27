import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  FiCode, FiLayout, FiPenTool, FiSmartphone,
  FiServer, FiTrendingUp,
} from 'react-icons/fi'

const services = [
  {
    icon: FiCode,
    title: 'Web Development',
    description:
      'Building responsive, fast, and modern websites using React, Node.js, and modern web technologies.',
    features: ['React & Next.js', 'REST API', 'Database Design', 'Performance Optimization'],
    color: '#38bdf8',
  },
  {
    icon: FiLayout,
    title: 'UI/UX Design',
    description:
      'Designing beautiful and intuitive user interfaces that provide outstanding user experiences.',
    features: ['Figma Prototypes', 'User Research', 'Wireframing', 'Design Systems'],
    color: '#0ea5e9',
  },
  {
    icon: FiPenTool,
    title: 'Graphic Design',
    description:
      'Creating stunning visual identities, logos, marketing materials, and brand experiences.',
    features: ['Logo Design', 'Brand Identity', 'Print Design', 'Social Media Kits'],
    color: '#7dd3fc',
  },
  {
    icon: FiSmartphone,
    title: 'Mobile-First Design',
    description:
      'Ensuring all digital products are fully responsive and optimized for mobile devices.',
    features: ['Responsive Layouts', 'Touch Interactions', 'PWA', 'Cross-device Testing'],
    color: '#bae6fd',
  },
  {
    icon: FiServer,
    title: 'Backend & APIs',
    description:
      'Developing secure, scalable server-side applications and RESTful APIs with Node.js.',
    features: ['Node.js / Express', 'MySQL & MongoDB', 'Authentication', 'API Security'],
    color: '#38bdf8',
  },
  {
    icon: FiTrendingUp,
    title: 'Consulting',
    description:
      'Helping businesses improve their digital presence with strategic tech and design advice.',
    features: ['Tech Strategy', 'Code Review', 'UX Audit', 'Project Planning'],
    color: '#0ea5e9',
  },
]

function ServiceCard({ service, index }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="glass-card border border-sky-400/10 p-7 group relative overflow-hidden"
      whileHover={{
        y: -6,
        borderColor: `${service.color}30`,
        boxShadow: `0 20px 60px ${service.color}10`,
      }}
    >
      {/* Corner glow */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{ background: service.color }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
      >
        <service.icon size={20} style={{ color: service.color }} />
      </div>

      {/* Title */}
      <h3 className="text-white font-display font-semibold text-lg mb-3">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sky-100/55 text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      {/* Features list */}
      <ul className="space-y-1.5">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-xs text-sky-100/50">
            <span
              className="w-1 h-1 rounded-full shrink-0"
              style={{ background: service.color }}
            />
            {feature}
          </li>
        ))}
      </ul>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
      />
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-sky-400/50" />
            <span className="text-sky-400 text-sm font-mono tracking-widest uppercase">Services</span>
            <div className="w-8 h-px bg-sky-400/50" />
          </div>
          <h2 className="section-title text-white">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-sky-100/50 mt-4 max-w-xl mx-auto">
            From concept to launch, I provide end-to-end digital solutions tailored to your needs.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <p className="text-sky-100/50 mb-6">
            Looking for a custom solution? Let's build something amazing together.
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="glow-btn"
          >
            Start a Project 🚀
          </button>
        </motion.div>
      </div>
    </section>
  )
}
