import { motion } from 'framer-motion'
import { Github, ExternalLink, FolderGit2, Lock, Calendar, UserCog } from 'lucide-react'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Projects
          </span>
          <h2 className="section-title mt-2">
            A few things I&apos;ve <span className="gradient-text">built</span>
          </h2>
          <p className="section-subtitle">
            Selected projects that reflect my interest in fullstack development,
            data, and solving real-world problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {projects.map((p, i) => {
            const demoOn = p.demoEnabled && p.demo && p.demo !== '#'
            const codeOn = p.codeEnabled && p.github && p.github !== '#'
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card glass-card-hover p-6 flex flex-col group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <FolderGit2 className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    {codeOn ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${p.title}`}
                        className="p-2 rounded-lg border border-white/10 text-gray-300 hover:text-accent hover:border-accent/40 transition"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    ) : (
                      <span
                        aria-label={`Source code unavailable for ${p.title}`}
                        title="Source code unavailable"
                        className="p-2 rounded-lg border border-white/5 text-gray-600 cursor-not-allowed"
                      >
                        <Lock className="w-4 h-4" />
                      </span>
                    )}
                    {demoOn ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${p.title}`}
                        className="p-2 rounded-lg border border-white/10 text-gray-300 hover:text-accent hover:border-accent/40 transition"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span
                        aria-label={`Live demo unavailable for ${p.title}`}
                        title="Live demo unavailable"
                        className="p-2 rounded-lg border border-white/5 text-gray-600 cursor-not-allowed"
                      >
                        <Lock className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-5">
                  <h3 className="font-semibold text-xl group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  {!codeOn && (
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-500">
                      Code private
                    </span>
                  )}
                  {!demoOn && (
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-500">
                      Demo soon
                    </span>
                  )}
                </div>

                {(p.year || p.role) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
                    {p.year && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent/80" />
                        {p.year}
                      </span>
                    )}
                    {p.role && (
                      <span className="inline-flex items-center gap-1.5">
                        <UserCog className="w-3.5 h-3.5 text-accent/80" />
                        {p.role}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-gray-400 mt-3 leading-relaxed flex-1">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {p.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  {codeOn ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-secondary text-sm py-2.5"
                    >
                      <Github className="w-4 h-4" /> Code
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="Source code is not available"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium bg-white/[0.03] border border-white/10 text-gray-500 cursor-not-allowed"
                    >
                      <Lock className="w-4 h-4" /> Code Unavailable
                    </button>
                  )}
                  {demoOn ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-primary text-sm py-2.5"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="Live demo is not available yet"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium bg-white/[0.03] border border-white/10 text-gray-500 cursor-not-allowed"
                    >
                      <Lock className="w-4 h-4" /> Demo Unavailable
                    </button>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
