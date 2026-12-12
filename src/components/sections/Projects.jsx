import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Search,
  Pill,
  Clock,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { motion, useReducedMotion } from 'motion/react'
import { projects } from '../../data/projects'
import { CosmicSphere } from '../ui/CosmicDecor'
import ProjectCaseStudyModal from '../ui/ProjectCaseStudyModal'

function MedhanitPreview() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#C4B5FD]/20 bg-gradient-to-br from-[#21183B] via-[#140F29] to-[#0B091A] p-4 shadow-2xl sm:p-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C4B5FD]/12 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8B5CF6]/25 text-[#67E8F9]">
            <Pill size={15} aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-bold text-[#F5F3FF]">
            Medhanit-Bet
          </span>
        </div>
        <span className="rounded-full border border-[#F0ABFC]/30 bg-[#F0ABFC]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F0ABFC]">
          Conceptual Product Preview · In Progress
        </span>
      </div>

      {/* Simulated medicine search bar */}
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#C4B5FD]/20 bg-[#080714]/75 px-3.5 py-2.5">
        <Search size={15} className="shrink-0 text-[#67E8F9]" aria-hidden="true" />
        <span className="truncate text-xs text-[#F5F3FF]/90">
          Amoxicillin 500mg Capsules
        </span>
        <span className="ml-auto shrink-0 rounded-lg bg-[#8B5CF6]/30 px-2.5 py-1 font-mono text-[10px] text-[#C4B5FD]">
          Bahir Dar
        </span>
      </div>

      {/* Results + Map split */}
      <div className="mt-4 grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-2.5">
          <div className="rounded-xl border border-[#67E8F9]/25 bg-[#17112B]/90 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#F5F3FF]">
                Selam Community Pharmacy
              </p>
              <span className="rounded-full bg-[#67E8F9]/15 px-2 py-0.5 font-mono text-[10px] text-[#67E8F9]">
                In Stock
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A5A0B8]">
              <span className="font-mono font-semibold text-[#F0ABFC]">
                ETB 180
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={11} aria-hidden="true" />
                Exp: 11/2027
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[#C4B5FD]/15 bg-[#17112B]/70 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#F5F3FF]">
                Abay Care Pharmacy
              </p>
              <span className="rounded-full bg-[#8B5CF6]/20 px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
                Limited
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A5A0B8]">
              <span className="font-mono font-semibold text-[#F0ABFC]">
                ETB 195
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={11} aria-hidden="true" />
                Exp: 08/2027
              </span>
            </div>
          </div>
        </div>

        {/* Map-based selection preview */}
        <div className="relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-xl border border-[#C4B5FD]/15 bg-[radial-gradient(circle_at_60%_40%,rgba(103,232,249,0.16),rgba(8,7,20,0.92))] p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A5A0B8]">
              OSM · Leaflet
            </span>
            <MapPin size={14} className="text-[#67E8F9]" aria-hidden="true" />
          </div>

          <div className="my-2 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#67E8F9] shadow-[0_0_12px_#67E8F9]" />
            <span className="h-px w-10 border-t border-dashed border-[#C4B5FD]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F0ABFC] shadow-[0_0_10px_#F0ABFC]" />
          </div>

          <p className="text-[11px] text-[#C4B5FD]">
            1.2 km · Kebele 04, Bahir Dar
          </p>
        </div>
      </div>
    </div>
  )
}

function ScreenshotPreview({ project }) {
  const [imgError, setImgError] = useState(false)
  const hasImage = Boolean(project.screenshotPath) && !imgError

  if (hasImage) {
    return (
      <div className="flex w-full items-center justify-center overflow-hidden rounded-lg border border-[#C4B5FD]/20 bg-[#0B091A] shadow-xl">
        <img
          src={project.screenshotPath}
          alt={`${project.name} application screenshot`}
          onError={() => setImgError(true)}
          className="h-auto max-h-[340px] w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div className="flex aspect-[16/10] max-h-[340px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#C4B5FD]/25 bg-gradient-to-br from-[#21183B]/75 via-[#140F29]/90 to-[#080714] p-5 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C4B5FD]/25 bg-[#17112B] text-[#C4B5FD]">
        <ImageIcon size={22} aria-hidden="true" />
      </div>
      <p className="mt-3 font-display text-base font-semibold text-[#F5F3FF]">
        {project.name} Screenshot Placeholder
      </p>
      {project.screenshotHint && (
        <p className="mt-1 font-mono text-[11px] text-[#A5A0B8]">
          Add image at {project.screenshotHint}
        </p>
      )}
    </div>
  )
}

function renderProjectVisual(project) {
  if (project.previewType === 'medhanit') {
    return <MedhanitPreview />
  }
  return <ScreenshotPreview project={project} />
}

function Projects() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedProject, setSelectedProject] = useState(null)
  const triggerRef = useRef(null)

  const handleOpenDetails = (project, event) => {
    triggerRef.current = event.currentTarget
    setSelectedProject(project)
  }

  const handleCloseDetails = () => {
    setSelectedProject(null)
    triggerRef.current?.focus()
  }

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="cosmic-section relative overflow-hidden bg-[#080714] text-[#F5F3FF] outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/12 blur-[150px]"
      />
      <CosmicSphere
        variant="pink"
        sizeClass="h-16 w-16 md:h-24 md:w-24"
        float="slow"
        className="pointer-events-none absolute right-6 top-16 hidden opacity-70 lg:block"
      />

      <div className="cosmic-container relative z-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#67E8F9]">
            Selected Work
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            MY RECENT{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] via-[#F0ABFC] to-[#67E8F9] bg-clip-text text-transparent">
              WORK
            </span>
          </h2>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1
            const isInProgress = project.status === 'In Progress'
            const motionProps = shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.12 },
                  transition: { duration: 0.55, delay: index * 0.06 },
                }

            return (
              <motion.article
                key={project.id}
                {...motionProps}
                className="cosmic-card group relative overflow-hidden rounded-3xl transition duration-300 hover:border-[#8B5CF6]/45"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 h-72 w-72 rounded-full blur-[110px] ${
                    isReversed ? 'left-10 bg-[#67E8F9]/12' : 'right-10 bg-[#8B5CF6]/18'
                  }`}
                />

                <div
                  className={`relative z-10 grid items-center gap-6 p-5 sm:p-6 lg:gap-8 lg:p-7 ${
                    isReversed
                      ? 'lg:grid-cols-[1.15fr_0.95fr]'
                      : 'lg:grid-cols-[0.95fr_1.15fr]'
                  }`}
                >
                  <div className={isReversed ? 'lg:order-2' : ''}>
                    {renderProjectVisual(project)}
                  </div>

                  <div className={isReversed ? 'lg:order-1' : ''}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          isInProgress
                            ? 'border-[#F0ABFC]/35 bg-[#F0ABFC]/10 text-[#F0ABFC]'
                            : 'border-[#67E8F9]/30 bg-[#67E8F9]/10 text-[#67E8F9]'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="font-mono text-xs text-[#A5A0B8]">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3FF] sm:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#A5A0B8] sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#C4B5FD]/15 bg-[#080714]/60 px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => handleOpenDetails(project, e)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] px-4 py-2 text-xs font-semibold text-[#F5F3FF] shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(139,92,246,0.55)] sm:text-sm"
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C4B5FD]/25 bg-[#17112B] px-4 py-2 text-xs font-semibold text-[#F5F3FF] transition hover:border-[#67E8F9]/60 hover:text-[#67E8F9] sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C4B5FD]/25 bg-[#17112B] px-4 py-2 text-xs font-semibold text-[#F5F3FF] transition hover:border-[#67E8F9]/60 hover:text-[#67E8F9] sm:text-sm"
                        >
                          <FaGithub size={14} aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={handleCloseDetails}
        renderPreview={renderProjectVisual}
      />
    </section>
  )
}

export default Projects
