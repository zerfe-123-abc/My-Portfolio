import { motion, useReducedMotion } from 'motion/react'
import { journey } from '../../data/journey'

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
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/12 blur-[150px]"
      />

      <div className="cosmic-container relative z-10">
        <div className="mb-10 md:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C4B5FD]">
            Progression
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            DEVELOPMENT{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] to-[#8B5CF6] bg-clip-text text-transparent">
              JOURNEY
            </span>
          </h2>
        </div>

        {/* Chronological Road Timeline */}
        <div className="relative">
          {/* Desktop / Tablet continuous winding asphalt road */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 top-6 hidden w-28 -translate-x-1/2 md:block"
          >
            <svg
              viewBox="0 0 120 800"
              preserveAspectRatio="none"
              fill="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="journeyRoadGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#F0ABFC" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Subtle violet/cyan outer glow */}
              <path
                d="M60 0 C22 100, 22 160, 60 220 C98 280, 98 340, 60 400 C22 460, 22 520, 60 580 C98 640, 98 710, 60 800"
                stroke="url(#journeyRoadGlow)"
                strokeWidth="44"
                strokeOpacity="0.22"
                strokeLinecap="round"
              />
              {/* Subtle road edge border */}
              <path
                d="M60 0 C22 100, 22 160, 60 220 C98 280, 98 340, 60 400 C22 460, 22 520, 60 580 C98 640, 98 710, 60 800"
                stroke="rgba(196, 181, 253, 0.28)"
                strokeWidth="38"
                strokeLinecap="round"
              />
              {/* Dark asphalt roadbed */}
              <path
                d="M60 0 C22 100, 22 160, 60 220 C98 280, 98 340, 60 400 C22 460, 22 520, 60 580 C98 640, 98 710, 60 800"
                stroke="#120E24"
                strokeWidth="34"
                strokeLinecap="round"
              />
              {/* Dashed center lane markings */}
              <path
                d="M60 8 C22 100, 22 160, 60 220 C98 280, 98 340, 60 400 C22 460, 22 520, 60 580 C98 640, 98 710, 60 792"
                stroke="url(#journeyRoadGlow)"
                strokeWidth="2.5"
                strokeDasharray="10 12"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Mobile continuous vertical asphalt road */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-5 top-6 w-7 -translate-x-1/2 rounded-full border border-[#C4B5FD]/25 bg-[#120E24] shadow-[0_0_24px_rgba(139,92,246,0.2)] md:hidden"
          >
            <div className="mx-auto h-full w-px border-l-2 border-dashed border-[#67E8F9]/55" />
          </div>

          {/* Milestone rows in chronological order 01 -> 04 */}
          <div className="space-y-6 md:space-y-8">
            {journey.map((item, index) => {
              const isLeft = index % 2 === 0

              const motionProps = shouldReduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.15 },
                    transition: { duration: 0.5, delay: index * 0.08 },
                  }

              return (
                <motion.div
                  key={item.number}
                  {...motionProps}
                  className="relative grid items-center pl-14 md:grid-cols-[1fr_112px_1fr] md:gap-2 md:pl-0"
                >
                  {/* Mobile numbered road marker + connector */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center md:hidden"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#67E8F9]/50 bg-[#17112B] font-mono text-xs font-bold text-[#F5F3FF] shadow-[0_0_20px_rgba(139,92,246,0.45)]">
                      {item.number}
                    </span>
                    <span className="h-px w-4 bg-gradient-to-r from-[#67E8F9]/60 to-[#8B5CF6]/40" />
                  </div>

                  {/* Desktop/Tablet numbered road marker + horizontal connector */}
                  <div
                    aria-hidden="true"
                    className="relative hidden items-center justify-center md:col-start-2 md:row-start-1 md:flex"
                  >
                    <span
                      className={`absolute top-1/2 h-px w-8 -translate-y-1/2 ${
                        isLeft
                          ? 'right-1/2 mr-6 bg-gradient-to-l from-[#67E8F9]/65 to-[#8B5CF6]/35'
                          : 'left-1/2 ml-6 bg-gradient-to-r from-[#67E8F9]/65 to-[#8B5CF6]/35'
                      }`}
                    />
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#67E8F9]/45 bg-[#17112B] font-mono text-sm font-bold text-[#F5F3FF] shadow-[0_0_24px_rgba(139,92,246,0.5)]">
                      {item.number}
                    </span>
                  </div>

                  {/* Milestone Card */}
                  <article
                    className={`cosmic-card group relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:border-[#8B5CF6]/55 sm:p-6 ${
                      isLeft
                        ? 'md:col-start-1 md:row-start-1'
                        : 'md:col-start-3 md:row-start-1'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/60 to-transparent"
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#67E8F9]">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs text-[#A5A0B8]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F5F3FF] sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-[#C4B5FD]">
                      {item.subtitle}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A0B8] sm:text-[15px]">
                      {item.description}
                    </p>

                    {item.technologies?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#C4B5FD]/18 bg-[#080714]/60 px-3 py-1 font-mono text-[11px] text-[#C4B5FD]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journey
