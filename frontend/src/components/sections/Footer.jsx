import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:uwasehonorine67@gmail.com', label: 'Email' },
]

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

function handleClick(e, href) {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 px-6 border-t border-sky-400/10">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                <span className="font-display font-bold text-white text-lg">H</span>
              </div>
              <div>
                <p className="font-display font-semibold text-white">Uwase Honorine</p>
                <p className="text-sky-400/60 text-xs font-mono">Software Engineer & Designer</p>
              </div>
            </div>
            <p className="text-sky-100/50 text-sm leading-relaxed">
              Crafting beautiful digital experiences from Kigali, Rwanda. 
              Open to freelance and full-time opportunities.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-display">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => handleClick(e, href)}
                    className="text-sky-100/50 text-sm hover:text-sky-300 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-sky-400/30 group-hover:bg-sky-400 transition-colors" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-display">Let's Connect</h4>
            <p className="text-sky-100/50 text-sm mb-4">
              Available for projects and collaborations.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-card border border-sky-400/15 flex items-center justify-center text-sky-300/60 hover:text-sky-300 hover:border-sky-400/40 transition-all rounded-xl"
                  whileHover={{ scale: 1.1, y: -2 }}
                  title={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sky-100/30 text-xs">
          <p>
            © {new Date().getFullYear()} Uwase Honorine. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <FiHeart className="text-sky-400/60" size={12} /> in Rwanda
          </p>
        </div>
      </div>
    </footer>
  )
}
