import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiDownload, FiUser, FiCode, FiLayout } from 'react-icons/fi'
import profilePhoto from '../../assets/profile-professional.png'

// Quick stats
const stats = [
  { label: 'Projects Done', value: '30+', icon: FiCode },
  { label: 'Happy Clients', value: '20+', icon: FiUser },
  { label: 'Years Experience', value: '3+', icon: FiLayout },
]

// Animation wrapper
function FadeInWhenVisible({ children, delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <FadeInWhenVisible>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-sky-400/50" />
            <span className="text-sky-400 text-sm font-mono tracking-widest uppercase">About Me</span>
          </div>
        </FadeInWhenVisible>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <FadeInWhenVisible delay={0.1}>
            <div className="relative mx-auto lg:mx-0 w-fit">
              {/* Decorative border */}
              <motion.div
                className="absolute -inset-3 rounded-3xl border border-sky-400/20"
                animate={{ rotate: [0, 1, -1, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -inset-6 rounded-3xl border border-sky-400/10"
                animate={{ rotate: [0, -1, 1, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Main image */}
              <div className="relative w-[280px] h-[340px] md:w-[340px] md:h-[420px] rounded-3xl overflow-hidden glass-card border border-sky-400/20">
                <img
                  src={profilePhoto}
                  alt="Uwase Honorine - Professional"
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020b18]/40 to-transparent" />
              </div>

              {/* Floating location badge */}
              <motion.div
                className="absolute -bottom-5 -right-5 glass-card border border-sky-400/20 px-4 py-3 rounded-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-white text-sm font-semibold">📍 Rwanda</p>
                <p className="text-sky-400/70 text-xs">Kigali, RW</p>
              </motion.div>

              {/* Floating skill badge */}
              <motion.div
                className="absolute -top-4 -left-4 glass-card border border-sky-400/20 px-3 py-2 rounded-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <p className="text-sky-300 text-xs font-mono">⚡ Full Stack</p>
              </motion.div>
            </div>
          </FadeInWhenVisible>

          {/* Right: Text content */}
          <div className="space-y-6">
            <FadeInWhenVisible delay={0.2}>
              <h2 className="section-title text-white">
                Passionate about{' '}
                <span className="gradient-text">Creative</span>
                <br />
                Technology
              </h2>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.3}>
              <p className="text-sky-100/70 leading-relaxed text-lg">
                I'm <strong className="text-sky-300">Uwase Honorine</strong>, a Software Engineer,
                Web Designer, and Graphic Designer based in Rwanda. I love building digital
                products that are both beautiful and functional.
              </p>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.4}>
              <p className="text-sky-100/60 leading-relaxed">
                With a strong foundation in full-stack development and a keen eye for design,
                I bridge the gap between engineering and aesthetics. I'm dedicated to creating
                seamless user experiences that make an impact.
              </p>
            </FadeInWhenVisible>

            {/* Key info */}
            <FadeInWhenVisible delay={0.5}>
              <div className="glass-card p-5 border border-sky-400/15 space-y-3">
                {[
                  { label: 'Email', value: 'uwasehonorine67@gmail.com' },
                  { label: 'Phone', value: '+250 783 869 506' },
                  { label: 'Location', value: 'Kigali, Rwanda' },
                  { label: 'Status', value: '✅ Open to opportunities' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center gap-4 text-sm">
                    <span className="text-sky-400/60 w-20 shrink-0 font-mono text-xs">{label}</span>
                    <span className="text-white/80">{value}</span>
                  </div>
                ))}
              </div>
            </FadeInWhenVisible>

            {/* Download CV button */}
            <FadeInWhenVisible delay={0.6}>
              <a
                href="#"
                className="inline-flex items-center gap-2 glow-btn"
              >
                <FiDownload size={16} />
                Download CV
              </a>
            </FadeInWhenVisible>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 mt-20">
          {stats.map(({ label, value, icon: Icon }, i) => (
            <FadeInWhenVisible key={label} delay={0.2 * i}>
              <motion.div
                className="glass-card glass-card-hover p-6 text-center border border-sky-400/10"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center">
                  <Icon className="text-sky-400" size={20} />
                </div>
                <p className="text-3xl font-bold font-display gradient-text glow-text">{value}</p>
                <p className="text-sky-100/50 text-sm mt-1">{label}</p>
              </motion.div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  )
}
