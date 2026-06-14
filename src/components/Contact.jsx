import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react'

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: "raflyraflyramadhan7477@gmail.com",
    href: "mailto:raflyraflyramadhan7477@gmail.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/RAFLY404",
    href: "https://github.com/RAFLY404",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/RaflyRamadhan",
    href: "https://www.linkedin.com/in/rafly-ramadhan-32a85628a/",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4500)
  }

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Contact
          </span>
          <h2 className="section-title mt-2">
            Let&apos;s <span className="gradient-text">build something</span> together
          </h2>
          <p className="section-subtitle mx-auto">
            I&apos;m open to internships, freelance work, and interesting
            collaborations. Drop a message or reach me on any of the platforms
            below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 mt-14">
          {/* Contact cards */}
          <div className="lg:col-span-2 space-y-4">
            {contactCards.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card glass-card-hover p-5 flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-navy-950 transition">
                  <c.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    {c.label}
                  </p>
                  <p className="text-white truncate group-hover:text-accent transition">
                    {c.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass-card p-6 sm:p-8"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/60 focus:bg-white/[0.07] transition"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/60 focus:bg-white/[0.07] transition"
                />
              </div>
            </div>
            <div className="mt-4">
              <label
                htmlFor="message"
                className="block text-sm text-gray-300 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/60 focus:bg-white/[0.07] transition resize-none"
              />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
              <button type="submit" className="btn-primary">
                Send Message <Send className="w-4 h-4" />
              </button>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-400 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Thanks! Your message has been sent.
                </motion.div>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
