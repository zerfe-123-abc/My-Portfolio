import { ArrowUpRight, Download } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { CosmicSphere, OrbitalCluster } from '../ui/CosmicDecor'

function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const introMotion = shouldReduceMotion
    ? {}
    : {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    }

  const portraitMotion = shouldReduceMotion
    ? {}
    : {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
    }

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative overflow-hidden bg-[#080714] pb-16 pt-28 text-[#F5F3FF] outline-none md:pb-20 md:pt-32 lg:pb-24 lg:pt-36"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 h-[460px] w-[460px] rounded-full bg-[#8B5CF6]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[12%] h-[420px] w-[420px] rounded-full bg-[#67E8F9]/12 blur-[130px]"
      />


      <CosmicSphere
        variant="violet"
        sizeClass="h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44"
        float="slow"
        className="pointer-events-none absolute -left-8 top-16 opacity-90 sm:left-6 md:top-20"
      />
      <CosmicSphere
        variant="cyan"
        sizeClass="h-8 w-8 sm:h-10 sm:w-10"
        float="delayed"
        className="pointer-events-none absolute left-28 top-52 hidden opacity-85 sm:block md:left-48"
      />
      <CosmicSphere
        variant="pink"
        sizeClass="h-4 w-4"
        float="default"
        className="pointer-events-none absolute left-20 top-64 hidden opacity-75 sm:block md:left-36"
      />

      <div className="cosmic-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left column: Introduction shifted slightly right on desktop for visual balance */}
        <motion.div {...introMotion} className="lg:pl-8 xl:pl-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-[#67E8F9]">
            Full Stack Developer
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-[#F5F3FF]">
            Hello, I am{' '}
            <span className="bg-gradient-to-r from-[#F5F3FF] via-[#C4B5FD] to-[#F0ABFC] bg-clip-text text-transparent">
              Rahel Gedefaw.
            </span>
          </h1>

          <p className="mt-4 font-display text-[clamp(1.2rem,2.2vw,1.7rem)] font-medium tracking-tight text-[#C4B5FD]/90">
            I solve problems through code.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#EC4899] px-7 py-3.5 text-sm font-semibold text-[#F5F3FF] shadow-[0_0_32px_rgba(139,92,246,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(240,171,252,0.55)]"
            >
              <span>Contact Me</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <a
              href="/documents/Rahel_Gedefaw_CV.pdf"
              download="Rahel_Gedefaw_CV.pdf"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C4B5FD]/30 bg-[#17112B]/80 px-6 py-3.5 text-sm font-semibold text-[#F5F3FF] backdrop-blur-md transition hover:border-[#67E8F9]/60 hover:bg-[#21183B]"
            >
              <Download size={16} className="text-[#67E8F9]" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3 py-3 text-sm font-medium text-[#C4B5FD] transition hover:text-[#67E8F9]"
            >
              <span>Explore Work</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right column: Cosmic Portrait Frame */}
        {/* Right column: Cosmic Portrait Frame */}
        <motion.div
          {...portraitMotion}
          className="relative mx-auto flex w-full max-w-[320px] items-center justify-center sm:max-w-[390px] lg:max-w-[450px] xl:max-w-[480px]"
        >
          <OrbitalCluster className="absolute -inset-x-6 -inset-y-4 opacity-80 sm:-inset-x-10 sm:-inset-y-6" />

          <CosmicSphere
            variant="cyan"
            sizeClass="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20"
            float="default"
            className="absolute -right-2 top-6 z-20 sm:-right-5"
          />
          <CosmicSphere
            variant="pink"
            sizeClass="h-8 w-8 sm:h-10 sm:w-10"
            float="delayed"
            className="absolute -left-2 bottom-14 z-20 sm:-left-4"
          />

          <div className="relative z-10 w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[48%] rounded-b-[2rem] border border-[#C4B5FD]/30 bg-gradient-to-b from-[#21183B]/90 via-[#17112B]/95 to-[#100D24] p-2.5 shadow-[0_25px_70px_-15px_rgba(139,92,246,0.45)]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[46%] rounded-b-[1.5rem] border border-[#F5F3FF]/15 bg-[#100D24]">
                <img
                  src="/images/profile/my-photo.png"
                  alt="Portrait of Rahel Gedefaw"
                  className="h-full w-full object-cover object-top"
                />

                {/* Subtle bottom fade to blend the photo into the dark cosmic frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080714]/55 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
