import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  FiCode, FiLayout, FiDatabase, FiTool,
} from 'react-icons/fi'

// Skills data
const skillCategories = [
  {
    title: 'Frontend Development',
    icon: FiLayout,
    color: '#38bdf8',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Three.js / 3D Web', level: 70 },
    ],
  },
  {
    title: 'Backend Development',
    icon: FiCode,
    color: '#7dd3fc',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 85 },
      { name: 'PHP / Laravel', level: 75 },
      { name: 'REST APIs', level: 88 },
      { name: 'GraphQL', level: 65 },
    ],
  },
  {
    title: 'Database & Tools',
    icon: FiDatabase,
    color: '#0ea5e9',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 72 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Docker', level: 60 },
      { name: 'Linux', level: 75 },
    ],
  },
  {
    title: 'Design',
    icon: FiTool,
    color: '#bae6fd',
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'Photoshop', level: 80 },
      { name: 'Illustrator', level: 75 },
      { name: 'UI/UX Design', level: 85 },
      { name: 'Brand Identity', level: 78 },
    ],
  },
]

// Animated skill bar
function SkillBar({ name, level, color, delay }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sky-100/80 text-sm font-medium">{name}</span>
        <span className="text-sky-400/70 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

// Section animation wrapper
function FadeIn({ children, delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-sky-400/50" />
              <span className="text-sky-400 text-sm font-mono tracking-widest uppercase">My Skills</span>
              <div className="w-8 h-px bg-sky-400/50" />
            </div>
            <h2 className="section-title text-white">
              What I'm{' '}
              <span className="gradient-text">Good At</span>
            </h2>
            <p className="text-sky-100/50 mt-4 max-w-xl mx-auto">
              A collection of technologies and tools I've mastered through years of building
              real-world projects.
            </p>
          </div>
        </FadeIn>

        {/* Skill cards grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <FadeIn key={category.title} delay={catIdx * 0.15}>
              <motion.div
                className="glass-card border border-sky-400/10 p-7"
                whileHover={{
                  borderColor: 'rgba(56,189,248,0.25)',
                  boxShadow: '0 0 30px rgba(56,189,248,0.08)',
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${category.color}15`, border: `1px solid ${category.color}30` }}
                  >
                    <category.icon size={18} style={{ color: category.color }} />
                  </div>
                  <h3 className="text-white font-semibold font-display text-lg">{category.title}</h3>
                </div>

                {/* Skill bars */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={category.color}
                      delay={catIdx * 0.1 + skillIdx * 0.08}
                    />
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Tech logos strip */}
        <FadeIn delay={0.5}>
          <div className="mt-16 text-center">
            <p className="text-sky-100/40 text-sm mb-6 font-mono">Technologies I work with</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'React', 'Node.js', 'MySQL', 'MongoDB', 'Figma',
                'Docker', 'Git', 'PHP', 'Python', 'Three.js',
                'Tailwind', 'Express', 'GraphQL', 'Linux',
              ].map((tech) => (
                <motion.span
                  key={tech}
                  className="px-4 py-1.5 glass-card border border-sky-400/10 text-sky-300/70 text-xs rounded-full font-mono"
                  whileHover={{
                    borderColor: 'rgba(56,189,248,0.4)',
                    color: 'rgba(56,189,248,1)',
                    scale: 1.05,
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
