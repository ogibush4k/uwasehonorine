import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'
import axios from 'axios'

// Contact info items
const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'uwasehonorine67@gmail.com',
    href: 'mailto:uwasehonorine67@gmail.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+250 783 869 506',
    href: 'tel:+250783869506',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Kigali, Rwanda',
    href: 'https://maps.google.com/?q=Kigali,Rwanda',
  },
]

// Form field component
function FormField({ label, error, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sky-300/70 text-sm font-medium">{label}</label>
      {children}
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1">
          <FiAlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  )
}

// Input styling
const inputClass =
  'w-full bg-white/5 border border-sky-400/15 rounded-xl px-4 py-3 text-white placeholder-sky-300/30 text-sm focus:outline-none focus:border-sky-400/50 focus:bg-white/8 transition-all duration-300'

export default function Contact() {
  // Form state
  const [form, setForm] = useState({
    name: '', email: '', subject: '', message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  // Update form field
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // Frontend validation
  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email'
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    else if (form.message.trim().length < 10) newErrors.message = 'Message too short (min 10 chars)'
    return newErrors
  }

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    try {
      // Send to backend API
      await axios.post('/api/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })

      // Reset to idle after 5 seconds
      setTimeout(() => setStatus('idle'), 5000)
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err.response?.data?.message || 'Something went wrong. Please try again.'
      )
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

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
            <span className="text-sky-400 text-sm font-mono tracking-widest uppercase">Contact</span>
            <div className="w-8 h-px bg-sky-400/50" />
          </div>
          <h2 className="section-title text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-sky-100/50 mt-4 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
            Let's build something amazing together!
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Info cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="flex items-center gap-4 glass-card border border-sky-400/10 p-5 hover:border-sky-400/30 hover:bg-sky-500/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 group-hover:bg-sky-500/20 transition-all shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-sky-400/60 text-xs font-mono mb-0.5">{label}</p>
                  <p className="text-white/80 text-sm font-medium break-all">{value}</p>
                </div>
              </motion.a>
            ))}

            {/* Availability banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="glass-card border border-green-400/20 p-5 bg-green-500/5"
            >
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-green-400"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-green-400 text-sm font-medium">Available for Work</span>
              </div>
              <p className="text-sky-100/50 text-xs">
                Currently taking on new freelance projects and job opportunities.
                Response within 24 hours.
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card border border-sky-400/10 p-8 space-y-5"
            >
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField label="Your Name" error={errors.name}>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Honorine"
                    className={inputClass}
                  />
                </FormField>
                <FormField label="Email Address" error={errors.email}>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </FormField>
              </div>

              {/* Subject */}
              <FormField label="Subject" error={errors.subject}>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration"
                  className={inputClass}
                />
              </FormField>

              {/* Message */}
              <FormField label="Message" error={errors.message}>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  className={`${inputClass} resize-none`}
                />
              </FormField>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className={`w-full glow-btn flex items-center justify-center gap-2 ${
                  status === 'loading' || status === 'success' ? 'opacity-80 cursor-not-allowed' : ''
                }`}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'loading' && (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                )}
                {status === 'success' && (
                  <>
                    <FiCheck size={16} />
                    Message Sent! ✨
                  </>
                )}
                {status === 'error' && (
                  <>
                    <FiAlertCircle size={16} />
                    Try Again
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Status messages */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-500/10 border border-green-400/30 rounded-xl text-green-300 text-sm text-center"
                >
                  🎉 Thank you! Your message has been sent. I'll reply within 24 hours.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-400/30 rounded-xl text-red-300 text-sm text-center"
                >
                  ❌ {errorMessage}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
