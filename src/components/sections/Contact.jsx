import { useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { motion, useReducedMotion } from 'motion/react'
import {
  CosmicSphere,
  CosmicCrystal,
  CosmicPortalRing,
} from '../ui/CosmicDecor'

const PLACEHOLDER_EMAIL = 'YOUR_EMAIL@example.com'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(fieldName, value) {
  const trimmed = value.trim()
  if (fieldName === 'name') {
    return trimmed.length >= 2 ? '' : 'Please enter your name (at least 2 characters).'
  }
  if (fieldName === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    return EMAIL_REGEX.test(trimmed) ? '' : 'Please enter a valid email address.'
  }
  if (fieldName === 'subject') {
    return trimmed.length >= 3 ? '' : 'Please enter a short subject.'
  }
  if (fieldName === 'message') {
    return trimmed.length >= 10
      ? ''
      : 'Please enter a message (at least 10 characters).'
  }
  return ''
}

function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const subjectRef = useRef(null)
  const messageRef = useRef(null)

  const handleChange = (field) => (event) => {
    const nextVal = event.target.value
    setValues((prev) => ({ ...prev, [field]: nextVal }))
    if (errors[field]) {
      const nextErr = validateField(field, nextVal)
      setErrors((prev) => ({ ...prev, [field]: nextErr }))
    }
    if (statusMessage) setStatusMessage('')
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const err = validateField(field, values[field])
    setErrors((prev) => ({ ...prev, [field]: err }))
  }

  const buildDraft = () => {
    const subjectText = values.subject.trim()
    const bodyText = `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
    return { subjectText, bodyText }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      subject: validateField('subject', values.subject),
      message: validateField('message', values.message),
    }

    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    const firstInvalid = ['name', 'email', 'subject', 'message'].find(
      (key) => nextErrors[key],
    )

    if (firstInvalid) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      }
      refMap[firstInvalid].current?.focus()
      setStatusMessage('')
      return
    }

    const { subjectText, bodyText } = buildDraft()
    const mailtoHref = `mailto:${PLACEHOLDER_EMAIL}?subject=${encodeURIComponent(
      subjectText,
    )}&body=${encodeURIComponent(bodyText)}`

    setStatusMessage(
      'No backend email server is configured yet — opening your default email app with this message draft.',
    )
    window.location.href = mailtoHref
  }

  const handleCopyDraft = async () => {
    const { subjectText, bodyText } = buildDraft()
    const text = `Subject: ${subjectText}\n\n${bodyText}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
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

  const hasAnyError = Object.values(errors).some(Boolean)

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
        <div className="mb-10 text-center md:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#67E8F9]">
            Contact
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.85rem)] font-bold leading-tight tracking-tight">
            Let&apos;s build something{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] via-[#F0ABFC] to-[#67E8F9] bg-clip-text text-transparent">
              meaningful.
            </span>
          </h2>
        </div>

        <motion.div
          {...reveal}
          className="cosmic-glass relative overflow-hidden rounded-3xl p-5 shadow-[0_30px_80px_-20px_rgba(8,7,20,0.95)] sm:p-8 lg:p-11"
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            {/* Left: Contact Links */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F5F3FF]">
                  Get in touch
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A5A0B8] sm:text-base">
                  Open to software engineering internships and full-stack
                  collaborations.
                </p>

                <div className="mt-7 space-y-3">
                  <a
                    href="https://github.com/zerfe-123-abc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[52px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3 transition hover:border-[#8B5CF6]/60 hover:bg-[#17112B]"
                  >
                    <div className="flex items-center gap-3.5">
                      <FaGithub
                        size={19}
                        className="text-[#C4B5FD]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#F5F3FF]">
                          GitHub
                        </p>
                        <p className="font-mono text-[11px] text-[#A5A0B8]">
                          github.com/zerfe-123-abc
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="text-[#A5A0B8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#67E8F9]"
                    />
                  </a>

                  <div className="flex min-h-[52px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/40 px-5 py-3">
                    <div className="flex items-center gap-3.5">
                      <FaLinkedinIn
                        size={18}
                        className="text-[#C4B5FD]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#F5F3FF]">
                          LinkedIn
                        </p>
                        <p className="font-mono text-[11px] text-[#A5A0B8]">
                          Profile URL pending
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={`mailto:${PLACEHOLDER_EMAIL}`}
                    className="group flex min-h-[52px] items-center justify-between rounded-2xl border border-[#C4B5FD]/15 bg-[#080714]/55 px-5 py-3 transition hover:border-[#67E8F9]/50 hover:bg-[#17112B]"
                  >
                    <div className="flex items-center gap-3.5">
                      <Mail
                        size={18}
                        className="text-[#67E8F9]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#F5F3FF]">
                          Email
                        </p>
                        <p className="font-mono text-[11px] text-[#A5A0B8]">
                          {PLACEHOLDER_EMAIL} (placeholder)
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="text-[#A5A0B8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#67E8F9]"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Validated Contact Form with Mailto Fallback */}
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
              className="space-y-4"
            >
              <h3 id="contact-form-heading" className="sr-only">
                Send a message
              </h3>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[#C4B5FD]"
                >
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={
                    touched.name && errors.name ? 'contact-name-error' : undefined
                  }
                  placeholder="Your name"
                  className="min-h-[48px] w-full rounded-xl border border-[#C4B5FD]/18 bg-[#080714]/70 px-4 py-2.5 text-base text-[#F5F3FF] placeholder:text-[#A5A0B8]/55 transition focus:border-[#67E8F9]/60 focus:outline-none sm:text-sm"
                />
                {touched.name && errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F0ABFC]"
                  >
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[#C4B5FD]"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={
                    touched.email && errors.email
                      ? 'contact-email-error'
                      : undefined
                  }
                  placeholder="you@example.com"
                  className="min-h-[48px] w-full rounded-xl border border-[#C4B5FD]/18 bg-[#080714]/70 px-4 py-2.5 text-base text-[#F5F3FF] placeholder:text-[#A5A0B8]/55 transition focus:border-[#67E8F9]/60 focus:outline-none sm:text-sm"
                />
                {touched.email && errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F0ABFC]"
                  >
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#C4B5FD]"
                >
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={subjectRef}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={handleChange('subject')}
                  onBlur={handleBlur('subject')}
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                  aria-describedby={
                    touched.subject && errors.subject
                      ? 'contact-subject-error'
                      : undefined
                  }
                  placeholder="Internship or collaboration"
                  className="min-h-[48px] w-full rounded-xl border border-[#C4B5FD]/18 bg-[#080714]/70 px-4 py-2.5 text-base text-[#F5F3FF] placeholder:text-[#A5A0B8]/55 transition focus:border-[#67E8F9]/60 focus:outline-none sm:text-sm"
                />
                {touched.subject && errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F0ABFC]"
                  >
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#C4B5FD]"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  value={values.message}
                  onChange={handleChange('message')}
                  onBlur={handleBlur('message')}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={
                    touched.message && errors.message
                      ? 'contact-message-error'
                      : undefined
                  }
                  placeholder="Write a brief message..."
                  className="w-full resize-y rounded-xl border border-[#C4B5FD]/18 bg-[#080714]/70 px-4 py-3 text-base text-[#F5F3FF] placeholder:text-[#A5A0B8]/55 transition focus:border-[#67E8F9]/60 focus:outline-none sm:text-sm"
                />
                {touched.message && errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F0ABFC]"
                  >
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {hasAnyError && (
                <p role="alert" className="text-xs text-[#F0ABFC]">
                  Please review the highlighted fields before sending.
                </p>
              )}

              {statusMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-[#67E8F9]/30 bg-[#67E8F9]/10 p-3.5 text-xs text-[#F5F3FF]"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[#67E8F9]"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p>{statusMessage}</p>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#67E8F9]/35 bg-[#080714]/60 px-2.5 py-1 font-mono text-[11px] text-[#67E8F9] transition hover:bg-[#17112B]"
                      >
                        <Copy size={12} aria-hidden="true" />
                        <span>{copied ? 'Copied draft!' : 'Copy draft'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#EC4899] px-6 py-3 text-sm font-semibold text-[#F5F3FF] shadow-[0_0_28px_rgba(139,92,246,0.4)] transition hover:shadow-[0_0_36px_rgba(240,171,252,0.55)]"
              >
                <Send size={15} aria-hidden="true" />
                <span>Send via Email App</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
