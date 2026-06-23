'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Text color logic: 
  // - If scrolled: white (navy background)
  // - If not scrolled & on home: white (navy hero)
  // - If not scrolled & NOT on home: dark (white background)
  const textColor = (scrolled || isHome) ? '#ffffff' : 'var(--text-dark)'
  const navBg = scrolled ? '#0a1628' : 'transparent'

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 shadow-xl' : 'py-8'}`}
      style={{
        background: navBg,
        backdropFilter: scrolled ? 'blur(15px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201, 168, 76, 0.2)' : 'none',
        padding: scrolled ? '0.8rem 5%' : '1.5rem 5%',
      }}
    >
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 no-underline group"
        >
          <img
            src="/images/logo_h4u.png"
            alt="H4U Logo"
            className="w-16 h-16 object-contain navbar-logo-img"
          />
          <div className="font-playfair text-[1.6rem] font-bold leading-tight" style={{ color: textColor }}>
            Uttrakhand <span style={{ color: 'var(--gold-primary)' }}>Hotels4U</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-10 list-none items-center">
          {['about', 'properties', 'services'].map((item) => (
            <li key={item}>
              <a
                href={`/#${item}`}
                className="no-underline font-medium text-[0.95rem] transition-colors duration-300 capitalize"
                style={{ color: textColor }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--gold-dark)')}
                onMouseLeave={(e) => (e.target.style.color = textColor)}
              >
                {item}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/careers"
              className="no-underline font-medium text-[0.95rem] transition-colors duration-300 capitalize"
              style={{ color: textColor }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--gold-dark)')}
              onMouseLeave={(e) => (e.target.style.color = textColor)}
            >
              Careers
            </Link>
          </li>
          <li>
            <a
              href="https://www.mapsmyway.com"
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline font-medium text-[0.95rem] transition-colors duration-300"
              style={{ color: textColor }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--gold-dark)')}
              onMouseLeave={(e) => (e.target.style.color = textColor)}
            >
              Tours & Packages
            </a>
          </li>
          <div className="flex gap-4 items-center flex-shrink-0 ml-4">
            <Link
              href="/book"
              className="px-6 py-2 rounded-full text-[0.9rem] font-semibold transition-all duration-300 no-underline whitespace-nowrap flex-shrink-0"
              style={{
                color: textColor,
                border: `1.5px solid var(--gold-primary)`,
                background: 'transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}
            >
              Book Your Stay
            </Link>
            <a
              href="/#contact"
              className="px-6 py-2 rounded-full text-[0.9rem] font-semibold text-white no-underline transition-all hover:scale-105 whitespace-nowrap flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))' }}
            >
              Partner With Us
            </a>
          </div>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] cursor-pointer bg-transparent border-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-[2px] transition-all duration-300" style={{ background: textColor, transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span className="block w-6 h-[2px] transition-all duration-300" style={{ background: textColor, opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-[2px] transition-all duration-300" style={{ background: textColor, transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t" style={{ background: '#0a1628', borderColor: 'rgba(212, 175, 55, 0.2)' }}>
          <ul className="list-none flex flex-col gap-4 mt-4 px-4">
            {['about', 'properties', 'services', 'contact'].map((item) => (
              <li key={item}>
                <a
                  href={`/#${item}`}
                  className="no-underline font-medium capitalize"
                  style={{ color: '#ffffff' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/careers"
                className="no-underline font-medium capitalize"
                style={{ color: '#ffffff' }}
                onClick={() => setMenuOpen(false)}
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                href="/book"
                className="no-underline font-medium text-[var(--gold-primary)]"
                onClick={() => setMenuOpen(false)}
              >
                Book Your Stay
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
