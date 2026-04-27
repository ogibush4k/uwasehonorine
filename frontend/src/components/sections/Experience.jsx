import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiBriefcase, FiBook } from 'react-icons/fi'

// Experience data
const experience = [
  {
    role: 'Software Engineer',
    company: 'Tech Company Rwanda',
    period: '2023 – Present',
    description:
      'Building full-stack web applications for clients across Africa. Developed RESTful APIs, optimized database queries, and led frontend redesigns.',
    tags: ['React', 'Node.js', 'MySQL'],
  },
  {
    role: 'Web Designer & Developer',
    company: 'Freelance',
    period: '2022 – 2023',
    description:
      'Designed and developed custom websites for local businesses, NGOs, and startups. Delivered 20+ projects on time with high client satisfaction.',
    tags: ['Figma', 'React', 'WordPress'],
  },
  {
    role: 'Junior Frontend Developer',
    company: 'Digital Agency',
    period: '2021 – 2022',
    description:
      'Built responsive UI components, collaborated in agile sprints, and maintained client websites. Improved page load times by 40%.',
    tags: ['HTML/CSS', 'JavaScript', 'Vue.js'],
  },
]

// Education data
const education = [
  {
    degree: 'Bachelor of Computer Science',
    school: 'University of Rwanda',
    period: '2018 – 2022',
    description:
      'Studied software engineering, algorithms, data structures, databases, and computer networks. Graduated with distinction.',
    tags: ['Computer Science', 'Software Eng.'],
  },
  {
    degree: 'Full Stack Web Development',
    school: 'ALX Africa / Holberton',
    period: '2022 – 2023',
    description:
      'Intensive software engineering program covering Python, C, Linux, JavaScript, and full-stack development. Completed 12-month program.',
    tags: ['Python', 'Linux', 'JavaScript'],
  },
  {
    degree: 'UI/UX Design Certification',
    school: 'Coursera / Google',
    period: '2023',
    description:
      'Completed Google UX Design Professional Certificate covering user research, wireframing, prototyping, and design thinking.',
    tags: ['Figma', 'UX Research', 'Design'],
  },
]

// Timeline item
function TimelineItem({ item, index, isExperience }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isExperience ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="relative pl-8 pb-8 last:pb-0"
    >
      {/* Vertical line */}
      {index < (isExperience ? experience.length - 1 : education.length - 1) && (
        <div className="absolute left-3 top-5 bottom-0 w-px bg-gradient-to-b from-sky-400/40 to-transparent" />
      )}

      {/* Dot */}
      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-sky-400" />
      </div>

      {/* Card */}
      <div className="glass-card border border-sky-400/10 p-5 ml-2 group hover:border-sky-400/25 transition-all duration-300">
        {/* Period */}
        <span className="text-sky-400/60 text-xs font-mono">{item.period}</span>

        {/* Title */}
        <h4 className="text-white font-semibold mt-1 font-display">
          {isExperience ? item.role : item.degree}
        </h4>
        <p className="text-sky-300/70 text-sm mb-3">
          {isExperience ? item.company : item.school}
        </p>

        {/* Description */}
        <p className="text-sky-100/55 text-sm leading-relaxed mb-3">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-0.5 rounded-full text-xs bg-sky-500/10 text-sky-300/80 border border-sky-400/15 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const [tab, setTab] = useState('experience')

  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-sky-400/50" />
            <span className="text-sky-400 text-sm font-mono tracking-widest uppercase">Journey</span>
            <div className="w-8 h-px bg-sky-400/50" />
          </div>
          <h2 className="section-title text-white">
            Experience &{' '}
            <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="glass-card border border-sky-400/15 p-1.5 rounded-full flex gap-2">
            {[
              { key: 'experience', label: 'Experience', icon: FiBriefcase },
              { key: 'education', label: 'Education', icon: FiBook },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  tab === key
                    ? 'bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                    : 'text-sky-300/70 hover:text-sky-300'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          {tab === 'experience'
            ? experience.map((item, i) => (
                <TimelineItem key={item.role} item={item} index={i} isExperience={true} />
              ))
            : education.map((item, i) => (
                <TimelineItem key={item.degree} item={item} index={i} isExperience={false} />
              ))}
        </div>
      </div>
    </section>
  )
}
