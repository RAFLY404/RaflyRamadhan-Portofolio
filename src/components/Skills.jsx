import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Skills
          </span>
          <h2 className="section-title mt-2">
            Tools & technologies I <span className="gradient-text">work with</span>
          </h2>
          <p className="section-subtitle">
            A snapshot of the stack I use to design, build, and ship full
            applications - from pixel to database.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-accent/20 to-blue-500/10 border border-accent/20 flex items-center justify-center text-accent">
                  <cat.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="tag hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
