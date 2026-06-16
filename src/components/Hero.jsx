import { useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Mail, Sparkles, GripVertical, RotateCcw } from 'lucide-react'

const techBadges = [
  'React',
  'Node.js',
  'Laravel',
  'Express.js',
  'Flutter',
  'Tailwind CSS',
  'MySQL',
  'MongoDB',
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: 'easeOut' },
  }),
}

function InteractiveCodeCard() {
  // Drag position (also drives the 3D tilt)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring-smoothed values for buttery tilt
  const springX = useSpring(x, { stiffness: 150, damping: 18, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 150, damping: 18, mass: 0.6 })

  // Map drag offset → tilt angles (clamped feel by limited range)
  const rotateY = useTransform(springX, [-120, 120], [-14, 14])
  const rotateX = useTransform(springY, [-120, 120], [10, -10])

  // Tiny parallax for the "screen dot" highlight
  const glowX = useTransform(springX, [-120, 120], ['40%', '60%'])
  const glowY = useTransform(springY, [-120, 120], ['40%', '60%'])

  const [hovered, setHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="relative aspect-square max-w-md mx-auto" style={{ perspective: 1200 }}>
      {/* Ambient glow behind card */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/20 via-blue-500/10 to-transparent blur-2xl"
        style={{ x: springX, y: springY }}
      />

      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.35}
        dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
        style={{ x, y, rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.99 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onDragStart={() => {
          setDragging(true)
          setHasInteracted(true)
        }}
        onDragEnd={() => setDragging(false)}
        className={`relative glass-card p-8 h-full flex flex-col justify-between select-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        } shadow-[0_30px_60px_-20px_rgba(34,211,238,0.25)]`}
      >
        {/* Moving accent highlight that follows the drag */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-60"
          style={{
            background: 'radial-gradient(220px circle at var(--gx) var(--gy), rgba(34,211,238,0.18), transparent 70%)',
            ['--gx']: glowX,
            ['--gy']: glowY,
          }}
        />

        <div className="relative flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <span className="w-3 h-3 rounded-full bg-green-400/70" />
          </div>
          <span className="text-xs text-gray-500 font-mono">Rafly.dev</span>
        </div>

        <pre className="relative text-xs sm:text-sm font-mono leading-relaxed text-gray-300 overflow-hidden">
{`const rafly = {
  role: "Fullstack Dev",
  uni:  "BINUS University",
  stack: [
    "React", "Node.js",
    "Laravel", "MySQL"
  ],
  focus: "Build, learn,
           and impact.",
};`}
        </pre>

        <div className="relative flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-gray-500">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Currently building cool things
          </div>

          {/* Drag hint — fades out after first interaction */}
          <motion.div
            animate={{ opacity: hasInteracted ? 0 : hovered ? 1 : 0.55 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1 text-gray-500"
          >
            <GripVertical className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Drag me</span>
          </motion.div>
        </div>

        {/* Reset button — only appears after the card has been moved */}
        <motion.button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={reset}
          aria-label="Reset card position"
          initial={false}
          animate={{
            opacity: hasInteracted ? 1 : 0,
            scale: hasInteracted ? 1 : 0.8,
          }}
          transition={{ duration: 0.25 }}
          className="absolute top-3 right-3 p-1.5 rounded-md border border-white/10 bg-white/5 text-gray-400 hover:text-accent hover:border-accent/40 transition pointer-events-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </motion.button>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding pt-28 md:pt-32"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Available for internship & freelance
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
            >
              Hi, I&apos;m <span className="gradient-text">Rafly Ramadhan</span>
              <br />
              <span className="text-gray-300 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Fullstack Developer.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed"
            >
              A Computer Science student at BINUS University who enjoys working
              across both the frontend and backend - designing user-friendly
              interfaces, building reliable server-side systems, and connecting
              everything into complete digital products that bring real value.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#projects" className="btn-primary">
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail className="w-4 h-4" /> Contact Me
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 flex flex-wrap gap-2"
            >
              {techBadges.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Decorative right side */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="lg:col-span-5 relative hidden lg:block"
          >
            <InteractiveCodeCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
