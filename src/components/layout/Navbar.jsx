import { useEffect, useRef, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const dialogRef = useRef(null)
  const openBtnRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scrollspy to highlight active section link and keep aria-current in sync
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target?.id) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (mobileOpen && !dialog.open) {
      dialog.showModal()
    } else if (!mobileOpen && dialog.open) {
      dialog.close()
    }
  }, [mobileOpen])

  const handleClose = () => {
    setMobileOpen(false)
    openBtnRef.current?.focus()
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#C4B5FD]/15 bg-[#080714]/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#F5F3FF] shadow-lg"
      >
        Skip to main content
      </a>

      <div className="cosmic-container flex items-center justify-between py-3.5 sm:py-4">
        {/* Custom R SVG logo */}
        <a
          href="#home"
          aria-label="Rahel Gedefaw — Home"
          className="inline-flex h-11 w-11 items-center justify-center transition hover:scale-105 md:h-14 md:w-14"
        >
          <img
            src="/rahel-logo.svg"
            alt="Rahel Gedefaw"
            className="h-full w-full scale-[1.55] object-contain"
          />
        </a>

        {/* Primary desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center md:flex">
          <ul className="flex items-center gap-1 rounded-full border border-[#C4B5FD]/15 bg-[#100D24]/75 px-2 py-1.5 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`inline-flex min-h-[36px] items-center rounded-full px-4 py-1.5 text-xs tracking-wide transition ${
                      isActive
                        ? 'bg-[#8B5CF6]/25 font-semibold text-[#F5F3FF] shadow-[inset_0_0_0_1px_rgba(196,181,253,0.3)]'
                        : 'font-medium text-[#A5A0B8] hover:bg-[#21183B]/80 hover:text-[#F5F3FF]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right action + Mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#C4B5FD]/25 bg-gradient-to-r from-[#8B5CF6]/25 to-[#F0ABFC]/15 px-4 py-2 text-xs font-semibold tracking-wide text-[#F5F3FF] transition hover:border-[#67E8F9]/50 hover:shadow-[0_0_24px_rgba(139,92,246,0.35)] sm:inline-flex"
          >
            <span>Contact Me</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            ref={openBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C4B5FD]/20 bg-[#17112B]/80 text-[#F5F3FF] transition hover:border-[#8B5CF6] md:hidden"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible mobile navigation dialog */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onCancel={(e) => {
          e.preventDefault()
          handleClose()
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose()
          }
        }}
        className="m-0 ml-auto h-full max-h-none w-full max-w-xs border-l border-[#C4B5FD]/20 bg-[#100D24]/95 p-6 text-[#F5F3FF] backdrop-blur-xl backdrop:bg-[#080714]/75 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between border-b border-[#C4B5FD]/15 pb-4">
          <span className="inline-flex h-11 w-11 items-center justify-center">
            <img
              src="/rahel-logo.svg"
              alt="Rahel Gedefaw"
              className="h-full w-full scale-[1.55] object-contain"
            />
          </span>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close navigation menu"
            autoFocus
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C4B5FD]/20 bg-[#17112B] text-[#F5F3FF] transition hover:border-[#67E8F9]/50"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-6">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={handleClose}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? 'bg-[#8B5CF6]/25 text-[#F5F3FF]'
                        : 'text-[#C4B5FD] hover:bg-[#21183B] hover:text-[#F5F3FF]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" className="text-[#8B5CF6]" />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-8 border-t border-[#C4B5FD]/15 pt-6">
          <a
            href="#contact"
            onClick={handleClose}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C084FC] px-6 py-3 text-sm font-semibold text-[#F5F3FF] shadow-[0_0_24px_rgba(139,92,246,0.45)]"
          >
            <span>Get in touch</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </dialog>
    </header>
  )
}

export default Navbar
