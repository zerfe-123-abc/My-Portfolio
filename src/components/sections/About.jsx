import { GraduationCap, Code2, Lightbulb } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

const facts = [
  {
    icon: GraduationCap,
    title: 'Bahir Dar University',
    detail: '4th-Year Software Engineering',
    accent: 'text-[#67E8F9] bg-[#67E8F9]/10 border-[#67E8F9]/25',
  },
  {
    icon: Code2,
    title: 'Full-Stack Focus',
    detail: 'React · Node.js · Express · MongoDB',
    accent: 'text-[#C4B5FD] bg-[#8B5CF6]/15 border-[#8B5CF6]/30',
  },
  {
    icon: Lightbulb,
    title: 'Approach',
    detail: 'Learning through practical builds',
    accent: 'text-[#F0ABFC] bg-[#F0ABFC]/10 border-[#F0ABFC]/25',
  },
]

function About() {
  const shouldReduceMotion = useReducedMotion()

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay },
        }

  return (
    <section
      id="about"
      tabIndex={-1}
      className="cosmic-section relative overflow-hidden bg-[#100D24] text-[#F5F3FF] outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/14 blur-[130px]"
      />

      <div className="cosmic-container relative z-10">
        <motion.div {...reveal(0)} className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C4B5FD]">
            About
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            Designing with clarity,{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] via-[#8B5CF6] to-[#67E8F9] bg-clip-text text-transparent">
              building with purpose.
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A5A0B8] sm:text-lg">
            Fourth-year Software Engineering student at Bahir Dar University
            building intuitive, full-stack web applications and seeking
            internship opportunities.
          </p>
        </motion.div>

        <motion.div
          {...reveal(0.1)}
          className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3"
        >
          {facts.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="cosmic-card rounded-2xl p-6 transition hover:border-[#8B5CF6]/45"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                >
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#F5F3FF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#A5A0B8]">{item.detail}</p>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default About
