import { FaGithub } from 'react-icons/fa'
import { Mail, Home, User, FolderKanban, Briefcase } from 'lucide-react'

/**
 * Narrow vertical floating glass rail inspired by Reference Image 1's left sidebar.
 * Visible on xl+ viewports so it never crowds mobile/tablet content.
 */
function SocialRail() {
  return (
    <aside
      aria-label="Quick navigation and social links"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-[#C4B5FD]/20 bg-[#17112B]/65 px-2 py-3.5 shadow-[0_12px_40px_rgba(8,7,20,0.75)] backdrop-blur-xl xl:flex"
    >
      <a
        href="#home"
        aria-label="Scroll to Home"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#A5A0B8] transition hover:bg-[#8B5CF6]/25 hover:text-[#67E8F9]"
      >
        <Home size={16} aria-hidden="true" />
      </a>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#A5A0B8] transition hover:bg-[#8B5CF6]/25 hover:text-[#67E8F9]"
      >
        <User size={16} aria-hidden="true" />
      </a>
      <a
        href="#projects"
        aria-label="Scroll to Work"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#A5A0B8] transition hover:bg-[#8B5CF6]/25 hover:text-[#67E8F9]"
      >
        <FolderKanban size={16} aria-hidden="true" />
      </a>
      <a
        href="#experience"
        aria-label="Scroll to Development Journey"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#A5A0B8] transition hover:bg-[#8B5CF6]/25 hover:text-[#67E8F9]"
      >
        <Briefcase size={16} aria-hidden="true" />
      </a>

      <span className="my-1 h-px w-5 bg-[#C4B5FD]/20" aria-hidden="true" />

      <a
        href="https://github.com/zerfe-123-abc"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#A5A0B8] transition hover:bg-[#8B5CF6]/25 hover:text-[#F0ABFC]"
      >
        <FaGithub size={16} aria-hidden="true" />
      </a>
      <a
        href="#contact"
        aria-label="Contact Rahel"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#A5A0B8] transition hover:bg-[#8B5CF6]/25 hover:text-[#67E8F9]"
      >
        <Mail size={16} aria-hidden="true" />
      </a>
    </aside>
  )
}

export default SocialRail
