import { useEffect, useRef } from 'react'
import { Check, ExternalLink, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

function ProjectCaseStudyModal({
  project,
  onClose,
  renderPreview,
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  if (!project) {
    return (
      <dialog
        ref={dialogRef}
        aria-label="Project case study"
        className="hidden"
      />
    )
  }

  const { caseStudy } = project
  const isInProgress = project.status === 'In Progress'

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose()
        }
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-3xl border border-[#C4B5FD]/25 bg-[#100D24] p-0 text-[#F5F3FF] shadow-[0_30px_90px_rgba(8,7,20,0.95)] backdrop:bg-[#080714]/80 backdrop:backdrop-blur-md"
    >
      {/* Sticky modal header */}
      <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#C4B5FD]/15 bg-[#100D24]/95 px-6 py-4 backdrop-blur-md sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
              isInProgress
                ? 'border-[#F0ABFC]/35 bg-[#F0ABFC]/10 text-[#F0ABFC]'
                : 'border-[#67E8F9]/30 bg-[#67E8F9]/10 text-[#67E8F9]'
            }`}
          >
            {project.status}
          </span>
          <span className="font-mono text-xs text-[#A5A0B8]">
            {project.category}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close case study"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C4B5FD]/20 bg-[#17112B] text-[#F5F3FF] transition hover:border-[#67E8F9]/60"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Modal body */}
      <div className="space-y-8 p-6 sm:p-8">
        <div>
          <h3
            id="case-study-title"
            className="font-display text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl"
          >
            {project.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#A5A0B8]">
            {caseStudy.overview}
          </p>
        </div>

        {/* Visual preview / screenshot */}
        <div>{renderPreview(project)}</div>

        {/* Problem & Solution */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#C4B5FD]/15 bg-[#17112B]/70 p-5">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              Problem Addressed
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A5A0B8]">
              {caseStudy.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C4B5FD]/15 bg-[#17112B]/70 p-5">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
              Solution
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A5A0B8]">
              {caseStudy.solution}
            </p>
          </div>
        </div>

        {/* Main Features */}
        {project.features?.length > 0 && (
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
              Main Features
            </h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl border border-[#C4B5FD]/10 bg-[#080714]/50 px-4 py-3 text-sm text-[#F5F3FF]/90"
                >
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-[#67E8F9]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Contribution & Decisions */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#C4B5FD]/15 bg-[#17112B]/70 p-5">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0ABFC]">
              My Contribution
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A5A0B8]">
              {caseStudy.contribution}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C4B5FD]/15 bg-[#17112B]/70 p-5">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#67E8F9]">
              Implementation Decisions
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A5A0B8]">
              {caseStudy.decisions}
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
            Technology Stack
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#C4B5FD]/18 bg-[#080714]/70 px-3.5 py-1.5 font-mono text-xs text-[#C4B5FD]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C4B5FD]/15 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] px-6 py-2.5 text-sm font-semibold text-[#F5F3FF] shadow-[0_0_24px_rgba(139,92,246,0.35)] transition hover:-translate-y-0.5"
              >
                <span>Live Demo</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C4B5FD]/25 bg-[#17112B] px-5 py-2.5 text-sm font-semibold text-[#F5F3FF] transition hover:border-[#67E8F9]/60 hover:text-[#67E8F9]"
              >
                <FaGithub size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="font-mono text-xs text-[#A5A0B8]">
                {isInProgress
                  ? 'Repository & live demo will be linked when ready.'
                  : 'Repository & live demo links pending.'}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#C4B5FD]/20 px-5 py-2 text-sm font-medium text-[#C4B5FD] transition hover:bg-[#21183B]"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default ProjectCaseStudyModal
