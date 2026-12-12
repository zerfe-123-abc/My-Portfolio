import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { FaGithub, FaTelegramPlane } from 'react-icons/fa'
import { motion, useReducedMotion } from 'motion/react'
import {
  CosmicSphere,
  CosmicCrystal,
  CosmicPortalRing,
} from '../ui/CosmicDecor'

const CONTACT_EMAIL = 'rahelgedefaw6@gmail.com'
const PHONE_NUMBER = '+251908114047'
const GMAIL_COMPOSE_BASE = `https://mail.google.com/mail/?${new URLSearchParams({
  view: 'cm',
  fs: '1',
  to: CONTACT_EMAIL,
}).toString()}`

function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const [phoneFeedback, setPhoneFeedback] = useState('')
  const [phoneCopied, setPhoneCopied] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    const coarseMedia = window.matchMedia('(pointer: coarse)')
    const syncTouch = () => setIsTouchDevice(coarseMedia.matches)
    syncTouch()
    coarseMedia.addEventListener('change', syncTouch)
    return () => coarseMedia.removeEventListener('change', syncTouch)
  }, [])

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER)
      setPhoneCopied(true)
      setPhoneFeedback(`Copied ${PHONE_NUMBER} to clipboard.`)
      setTimeout(() => {
        setPhoneCopied(false)
        setPhoneFeedback('')
      }, 3000)
    } catch {
      setPhoneCopied(false)
      setPhoneFeedback(
        `Clipboard unavailable — please copy ${PHONE_NUMBER} manually.`,
      )
    }
  }

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55 },
      }

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="cosmic-section relative overflow-hidden bg-[#100D24] text-[#F5F3FF] outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#8B5CF6]/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-[360px] w-[360px] rounded-full bg-[#67E8F9]/12 blur-[130px]"
      />

      <CosmicSphere
        variant="violet"
        sizeClass="h-20 w-20 md:h-28 md:w-28"
        float="slow"
        className="pointer-events-none absolute left-6 top-12 hidden opacity-85 lg:block"
      />
      <CosmicCrystal className="pointer-events-none absolute bottom-14 right-6 hidden h-28 w-24 opacity-80 lg:block" />
      <CosmicPortalRing className="pointer-events-none absolute -bottom-10 right-24 hidden h-28 w-28 opacity-75 lg:block" />

      <div className="cosmic-container relative z-10">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#67E8F9]">
            Contact
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            Have an idea or opportunity?{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] via-[#F0ABFC] to-[#67E8F9] bg-clip-text text-transparent">
              Let&apos;s talk.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A5A0B8]">
            Whether you have a project in mind, an opportunity to discuss, or
            simply want to connect, I&apos;d be happy to hear from you.
          </p>
        </div>

        <motion.div
          {...reveal}
          className="cosmic-glass relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-6 shadow-[0_30px_80px_-20px_rgba(8,7,20,0.95)] sm:p-8 lg:p-10"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#C4B5FD]/15 pb-5 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F5F3FF]">
                Get in touch
              </h3>
              <p className="mt-1 text-sm text-[#A5A0B8]">
                Open to software engineering internships and full-stack
                collaborations.
              </p>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <a
              href="https://github.com/zerfe-123-abc"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[60px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3.5 transition hover:border-[#8B5CF6]/60 hover:bg-[#17112B]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <FaGithub
                  size={19}
                  className="shrink-0 text-[#C4B5FD]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F3FF]">GitHub</p>
                  <p className="truncate font-mono text-[11px] text-[#A5A0B8]">
                    github.com/zerfe-123-abc
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="shrink-0 text-[#A5A0B8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#67E8F9]"
              />
            </a>

            <a
              href={GMAIL_COMPOSE_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[60px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3.5 transition hover:border-[#67E8F9]/50 hover:bg-[#17112B]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <Mail
                  size={18}
                  className="shrink-0 text-[#67E8F9]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F3FF]">Email</p>
                  <p className="truncate font-mono text-[11px] text-[#A5A0B8]">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="shrink-0 text-[#A5A0B8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#67E8F9]"
              />
            </a>

            <a
              href="https://t.me/rhythm_1221"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[60px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3.5 transition hover:border-[#67E8F9]/50 hover:bg-[#17112B]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <FaTelegramPlane
                  size={18}
                  className="shrink-0 text-[#67E8F9]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F3FF]">
                    Telegram
                  </p>
                  <p className="truncate font-mono text-[11px] text-[#A5A0B8]">
                    t.me/rhythm_1221
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="shrink-0 text-[#A5A0B8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#67E8F9]"
              />
            </a>

            {isTouchDevice ? (
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="group flex min-h-[60px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3.5 transition hover:border-[#F0ABFC]/50 hover:bg-[#17112B]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <Phone
                    size={18}
                    className="shrink-0 text-[#F0ABFC]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F3FF]">Phone</p>
                    <p className="truncate font-mono text-[11px] text-[#A5A0B8]">
                      {PHONE_NUMBER}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-[#A5A0B8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F0ABFC]"
                />
              </a>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label={`Copy phone number ${PHONE_NUMBER}`}
                  className="group flex min-h-[60px] w-full items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3.5 text-left transition hover:border-[#F0ABFC]/50 hover:bg-[#17112B]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Phone
                      size={18}
                      className="shrink-0 text-[#F0ABFC]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F5F3FF]">
                        Phone
                      </p>
                      <p className="truncate font-mono text-[11px] text-[#A5A0B8]">
                        {PHONE_NUMBER}
                      </p>
                    </div>
                  </div>
                  {phoneCopied ? (
                    <Check
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-[#67E8F9]"
                    />
                  ) : (
                    <Copy
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-[#A5A0B8] transition group-hover:text-[#F0ABFC]"
                    />
                  )}
                </button>
                {phoneFeedback && (
                  <p
                    role="status"
                    className="mt-1.5 px-1 font-mono text-[11px] text-[#67E8F9]"
                  >
                    {phoneFeedback}
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
