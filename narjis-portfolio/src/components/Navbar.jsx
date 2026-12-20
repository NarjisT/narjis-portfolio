import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E8E3D9]/80 bg-[#FAF8F3]/85 py-3 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Left: Personal Wordmark */}
        <a
          href="#home"
          className="group inline-flex items-baseline gap-1.5 text-[#292B27] transition-opacity hover:opacity-80"
          aria-label="Narjis Tabbassum — Back to top"
        >
          <span className="font-serif text-[20px] font-medium tracking-[-0.015em] sm:text-[22px]">
            Narjis Tabbassum
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#899B82] transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
        </a>

        {/* Right: Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`group relative py-1 text-[13.5px] font-normal tracking-[0.01em] transition-colors ${
                      isActive
                        ? 'text-[#292B27]'
                        : 'text-[#77766F] hover:text-[#292B27]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-[#899B82] transition-transform duration-300 ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            href="/resume.pdf"
            download="Narjis-Tabbassum-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#292B27]/15 bg-[#FFFFFF] px-4 py-2 text-[13px] font-medium text-[#292B27] shadow-[0_1px_2px_rgba(41,43,39,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#899B82] hover:bg-[#899B82] hover:text-[#FAF8F3]"
          >
            <span>Download Resume</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E3D9] bg-[#FFFFFF]/80 text-[#292B27] transition-colors hover:border-[#899B82] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[#E8E3D9] bg-[#FAF8F3]/98 px-6 pb-8 pt-4 shadow-[0_18px_40px_rgba(41,43,39,0.08)] backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-[#E8E3D9]/70">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.slice(1)
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                    >
                      <a
                        href={link.href}
                        onClick={handleLinkClick}
                        className={`flex items-center justify-between py-3.5 font-serif text-[22px] transition-colors ${
                          isActive
                            ? 'text-[#292B27]'
                            : 'text-[#77766F] hover:text-[#292B27]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-[#899B82]' : 'bg-transparent'
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-6">
                <a
                  href="/resume.pdf"
                  download="Narjis-Tabbassum-Resume.pdf"
                  onClick={handleLinkClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#292B27] px-5 py-3 text-[14px] font-medium text-[#FAF8F3] transition-colors hover:bg-[#6E8068]"
                >
                  <span>Download Resume</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
