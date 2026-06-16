import { motion } from 'framer-motion'
import { GraduationCap, Code2, Rocket, TrendingUp } from 'lucide-react'

const journey = [
  {
    icon: GraduationCap,
    period: '2024 — Present',
    title: 'Computer Science Student',
    place: 'BINUS University',
    text: 'Studying the foundations of computing - algorithms, data structures, databases, and software engineering - while applying what I learn through hands-on projects.',
  },
  {
    icon: Code2,
    period: 'Ongoing',
    title: 'Fullstack Developer Learning Path',
    place: 'Self-directed',
    text: 'Exploring both sides of web development: from React and Tailwind on the frontend, to Node.js, Express, Laravel, and SQL/NoSQL databases on the backend.',
  },
  {
    icon: Rocket,
    period: 'Ongoing',
    title: 'Building Real-World Projects',
    place: 'Personal & Academic',
    text: 'Designing and shipping projects across domains - point-of-sale systems, ML-powered web apps, NLP experiments - to turn theory into practical skill.',
  },
  {
    icon: TrendingUp,
    period: 'Always',
    title: 'Continuous Improvement',
    place: 'Mindset',
    text: 'Treating every challenge as a learning moment, refining my craft through repetition, feedback, and curiosity about how things really work.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Journey
          </span>
          <h2 className="section-title mt-2">
            My <span className="gradient-text">path so far</span>
          </h2>
          <p className="section-subtitle">
            A timeline of how I&apos;m growing as a developer — learning,
            building, and improving step by step.
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent md:-translate-x-1/2" />

          <ul className="space-y-10">
            {journey.map((j, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.li
                  key={j.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative md:grid md:grid-cols-2 md:gap-10 items-start"
                >
                  {/* Dot */}
                  <span className="absolute left-4 md:left-1/2 top-3 w-3 h-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_15px_rgba(34,211,238,0.6)] ring-4 ring-navy-950" />

                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft ? 'md:pr-10 md:text-right' : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <div className="glass-card glass-card-hover p-6">
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                          <j.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-accent">
                            {j.period}
                          </p>
                          <h3 className="font-semibold text-white">
                            {j.title}
                          </h3>
                          <p className="text-xs text-gray-500">{j.place}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 mt-4 leading-relaxed text-left">
                        {j.text}
                      </p>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
