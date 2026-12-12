import {
  Cloud,
  Code2,
  Database,
  Globe,
  KeyRound,
  Mail,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { FaCss3Alt } from 'react-icons/fa'
import {
  SiAxios,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiReactrouter,
  SiRender,
  SiTailwindcss,
  SiVercel,
  SiVite,
  SiZod,
} from 'react-icons/si'
import { motion, useReducedMotion } from 'motion/react'
import { skillCategories } from '../../data/skills'

const categoryIcons = {
  Frontend: Code2,
  'Backend & Authentication': ShieldCheck,
  Database: Database,
  'Deployment & Hosting': Cloud,
  'APIs & Services': Globe,
  'Development Tools': Wrench,
}

const skillIcons = {
  HTML: SiHtml5,
  CSS: FaCss3Alt,
  JavaScript: SiJavascript,
  React: SiReact,
  'React Router': SiReactrouter,
  'Tailwind CSS': SiTailwindcss,
  Axios: SiAxios,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': Server,
  'JWT Authentication': SiJsonwebtokens,
  Zod: SiZod,
  MongoDB: SiMongodb,
  'MongoDB Atlas': SiMongodb,
  Mongoose: Database,
  Vercel: SiVercel,
  Render: SiRender,
  'Brevo API': Mail,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': Code2,
  Postman: SiPostman,
  Vite: SiVite,
}

function Skills() {
  const shouldReduceMotion = useReducedMotion()

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.45, delay },
        }

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="cosmic-section relative overflow-hidden bg-[#100D24] text-[#F5F3FF] outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/14 blur-[140px]"
      />

      <div className="cosmic-container relative z-10">
        <motion.div {...reveal(0)} className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C4B5FD]">
            Tech Stack
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            Tools &amp;{' '}
            <span className="bg-gradient-to-r from-[#67E8F9] via-[#C4B5FD] to-[#F0ABFC] bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>

          {/* Orbital centerpiece with custom R mark */}
          <div className="relative mx-auto mt-6 flex h-24 max-w-md items-center justify-center sm:mt-8 sm:h-28">
            <svg
              viewBox="0 0 420 110"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse
                cx="210"
                cy="55"
                rx="190"
                ry="40"
                stroke="rgba(196,181,253,0.22)"
                strokeWidth="1"
              />
              <ellipse
                cx="210"
                cy="55"
                rx="130"
                ry="26"
                stroke="rgba(103,232,249,0.25)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>
            <img
              src="/rahel-logo.svg"
              alt="Rahel Gedefaw"
              className="relative h-20 w-20 scale-[1.45] object-contain"
            />
          </div>
        </motion.div>

        {/* Organized 6-category Skills Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const CategoryIcon = categoryIcons[category.title] ?? KeyRound

            return (
              <motion.article
                key={category.title}
                {...reveal(0.04 * index)}
                className="cosmic-card rounded-3xl p-6 transition hover:border-[#8B5CF6]/45"
              >
                <div className="flex items-center gap-3 border-b border-[#C4B5FD]/12 pb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C4B5FD]/25 bg-[#8B5CF6]/15 text-[#67E8F9]">
                    <CategoryIcon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#F5F3FF] sm:text-xl">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {category.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill] ?? Code2

                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2.5 rounded-full border border-[#C4B5FD]/22 bg-[#080714]/70 px-4 py-2 text-[15px] font-medium text-[#F5F3FF] transition hover:border-[#67E8F9]/55 hover:text-[#67E8F9] sm:px-5 sm:py-2.5 sm:text-base"
                      >
                        <SkillIcon
                          size={18}
                          className="shrink-0 text-[#C4B5FD]"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </span>
                    )
                  })}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
