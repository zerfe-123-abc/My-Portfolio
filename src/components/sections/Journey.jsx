import { GraduationCap, Code2, Rocket, BookOpen } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { journey } from '../../data/journey'

const icons = {
  education: GraduationCap,
  milestone: Code2,
  deployed: Rocket,
  learning: BookOpen,
}

const emblemAccents = {
  education: 'from-[#67E8F9]/30 to-[#6366F1]/30 border-[#67E8F9]/35 text-[#67E8F9]',
  milestone: 'from-[#8B5CF6]/35 to-[#F0ABFC]/25 border-[#C4B5FD]/35 text-[#C4B5FD]',
  deployed: 'from-[#F0ABFC]/30 to-[#8B5CF6]/30 border-[#F0ABFC]/35 text-[#F0ABFC]',
  learning: 'from-[#6366F1]/35 to-[#67E8F9]/25 border-[#8B5CF6]/35 text-[#C4B5FD]',
}

function Journey() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="cosmic-section relative overflow-hidden bg-[#080714] text-[#F5F3FF] outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/16 blur-[145px]"
      />

      <div className="cosmic-container relative z-10">
        <div className="mb-10 md:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C4B5FD]">
            Milestones
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            DEVELOPMENT{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] to-[#8B5CF6] bg-clip-text text-transparent">
              JOURNEY
            </span>
          </h2>
        </div>

        {/* 2x2 Dark Purple Card Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {journey.map((item, index) => {
            const Icon = icons[item.type] ?? Code2
            const accent = emblemAccents[item.type] ?? emblemAccents.milestone
            const motionProps = shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.15 },
                  transition: { duration: 0.5, delay: index * 0.08 },
                }

            return (
              <motion.article
                key={item.number}
                {...motionProps}
                className="group relative overflow-hidden rounded-3xl border border-[#C4B5FD]/18 bg-gradient-to-br from-[#21183B]/90 via-[#17112B]/95 to-[#100D24] p-6 shadow-[0_20px_50px_-20px_rgba(8,7,20,0.95)] transition duration-300 hover:border-[#8B5CF6]/55 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/60 to-transparent"
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-[0_0_24px_rgba(139,92,246,0.25)] ${accent}`}
                  >
                    <Icon size={21} aria-hidden="true" />
                  </div>

                  <div className="flex-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#67E8F9]">
                      {item.period}
                    </span>

                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F3FF]">
                      {item.title}
                    </h3>

                    <p className="text-sm font-medium text-[#C4B5FD]">
                      {item.organization}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A0B8]">
                      {item.description}
                    </p>

                    {item.technologies?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#C4B5FD]/15 bg-[#080714]/55 px-3 py-1 font-mono text-[11px] text-[#C4B5FD]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Journey
