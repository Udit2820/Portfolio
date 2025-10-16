import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mt-4 glass rounded-2xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold tracking-wide">Udit Pratap Singh</Link>
          <nav className="hidden md:flex gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-white/70 hover:text-white transition"
                onClick={(e) => {
                  // smooth scroll with offset for fixed navbar
                  e.preventDefault()
                  const el = document.querySelector(l.href)
                  if (el) {
                    const y = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 88
                    window.scrollTo({ top: y, behavior: 'smooth' })
                  }
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {/* TODO: Add your actual links here. GitHub: Udit2820 */}
            <a href="https://github.com/Udit2820" aria-label="GitHub" className="text-white/80 hover:text-white"><Github size={18} /></a>
            {/* TODO: Add your LinkedIn profile link (handle: udit2820?) */}
            <a href="https://www.linkedin.com/in/udit2820/" aria-label="LinkedIn" className="text-white/80 hover:text-white"><Linkedin size={18} /></a>
            {/* TODO: Update to mailto:udit2962@gmail.com */}
            <a href="mailto:udit2962@gmail.com" aria-label="Email" className="text-white/80 hover:text-white"><Mail size={18} /></a>
          </div>
        </div>
      </div>
    </header>
  )
}


