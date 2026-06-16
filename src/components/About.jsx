import { motion } from 'framer-motion'
import { GraduationCap, Layers, Lightbulb, Users } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'BINUS University',
    text: 'Currently pursuing a Computer Science degree, building strong foundations in software engineering.',
  },
  {
    icon: Layers,
    title: 'End-to-End Builder',
    text: 'I work across frontend, backend, databases, and system design to ship complete digital products.',
  },
  {
    icon: Lightbulb,
    title: 'Always Learning',
    text: 'Every project is a chance to explore new technologies and sharpen my problem-solving skills.',
  },
  {
    icon: Users,
    title: 'Community Impact',
    text: 'I aim to create meaningful solutions that bring real value and positive impact to people.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            About Me
          </span>
          <h2 className="section-title mt-2">
            A curious developer with a <span className="gradient-text">builder&apos;s mindset</span>
          </h2>
          <p className="section-subtitle">
            I&apos;m Rafly - a Computer Science student at BINUS University and a
            Fullstack Developer who loves turning ideas into real, working
            software. I enjoy the full journey of building: from designing clean
            interfaces, to architecting backend services and databases, to
            connecting it all into a polished product.
          </p>
          <p className="mt-4 text-gray-400 max-w-3xl leading-relaxed">
            For me, every project is an opportunity to learn something new,
            solve a real problem, and create solutions that bring value to the
            community. I&apos;m motivated by growth, hands-on practice, and the
            craft of building things that genuinely matter.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className="w-11 h-11 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
                <h.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white">{h.title}</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                {h.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
