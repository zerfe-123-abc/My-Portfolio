import { ArrowUp } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="border-t border-[#C4B5FD]/15 bg-[#080714] py-10 text-[#F5F3FF] md:py-12">
      <div className="cosmic-container flex flex-col justify-between gap-7 md:flex-row md:items-center">
        <a
          href="#home"
          aria-label="Rahel Gedefaw — Back to top"
          className="inline-flex h-11 w-11 items-center justify-center self-start transition hover:scale-105 md:h-14 md:w-14"
        >
          <img
            src="/rahel-logo.svg"
            alt="Rahel Gedefaw"
            className="h-full w-full scale-[1.55] object-contain"
          />
        </a>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[#A5A0B8] transition hover:text-[#C4B5FD]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/zerfe-123-abc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C4B5FD]/20 bg-[#17112B] text-[#C4B5FD] transition hover:border-[#8B5CF6] hover:text-[#F5F3FF]"
          >
            <FaGithub size={16} aria-hidden="true" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C4B5FD]/20 bg-[#17112B] text-[#67E8F9] transition hover:border-[#67E8F9]/60 hover:bg-[#21183B]"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="cosmic-container mt-8 flex flex-col justify-between gap-2 border-t border-[#C4B5FD]/10 pt-5 text-xs text-[#A5A0B8] sm:flex-row">
        <p>© {new Date().getFullYear()} Rahel Gedefaw</p>
        <p className="font-mono text-[11px] text-[#A5A0B8]/80">
          Software Engineering · Full-Stack
        </p>
      </div>
    </footer>
  )
}

export default Footer
