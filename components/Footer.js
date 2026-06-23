'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-10" style={{ background: '#111111', color: '#e5e5e5' }}>
      {/* Top Gold Border */}
      <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #b8860b, #ffd700, #b8860b)' }} />

      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">

          {/* Column 1: Brand */}
          <div data-aos="fade-up">
            <h3 className="font-playfair font-bold text-3xl mb-6 flex flex-col sm:flex-row gap-2 leading-tight">
              <span style={{ color: 'var(--gold-primary)' }}>Uttrakhand</span>
              <span className="text-white">Hotels4U</span>
            </h3>
            <p className="opacity-60 leading-relaxed mb-8 text-[0.95rem] max-w-[320px]">
              The gold standard of hospitality management across the Himalayas. We transform properties into premium destinations.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/hotels4u.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 hover:scale-110 no-underline"
                style={{ borderColor: 'rgba(212, 175, 55, 0.2)', color: 'var(--gold-pale)' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--gold-primary)'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gold-pale)'; }}
              >
                <span className="text-xs uppercase font-bold">I</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h4 className="font-bold text-sm mb-8 tracking-widest text-white uppercase">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'About Us', href: '/#about' },
                { name: 'Our Portfolio', href: '/#properties' },
                { name: 'Services', href: '/#services' },
                { name: 'Careers', href: '/careers' },
                { name: 'Contact Us', href: '/#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="opacity-60 hover:opacity-100 transition-all duration-300 no-underline inline-block hover:translate-x-2"
                    style={{ color: '#e5e5e5' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h4 className="font-bold text-sm mb-8 tracking-widest text-white uppercase">Get In Touch</h4>
            <ul className="flex flex-col gap-6 opacity-80 text-[0.95rem]">
              <li className="flex items-start gap-4">
                <span className="mt-1 flex-shrink-0" style={{ color: '#e91e63' }}>📍</span>
                <span className="opacity-70">Haridwar, Uttarakhand<br />India - 249401</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 flex-shrink-0" style={{ color: '#e91e63' }}>📞</span>
                <div className="flex flex-col gap-1 opacity-70">
                  <a href="tel:+918941000583" className="hover:text-white transition-colors no-underline text-inherit">+91 8941000583</a>
                  <a href="tel:+918941000584" className="hover:text-white transition-colors no-underline text-inherit">+91 8941000584</a>
                  <a href="tel:+918938053133" className="hover:text-white transition-colors no-underline text-inherit">+91 8938053133</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex-shrink-0" style={{ color: '#673ab7' }}>✉️</span>
                <a href="mailto:info@hotels4u.in" className="opacity-70 hover:text-white transition-colors no-underline text-inherit">info@hotels4u.in</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Travel Partner Box */}
          <div data-aos="fade-up" data-aos-delay="300">
            <div className="rounded-2xl p-8 border relative overflow-hidden h-full flex flex-col" style={{ borderColor: 'rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
              <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                Travel Partner
              </h4>
              <p className="text-sm opacity-60 mb-8 leading-relaxed">
                Get assured, premium travels and transport across Uttarakhand with our official partner.
              </p>
              <div className="mt-auto">
                <a
                  href="https://www.mapsmyway.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center py-4 rounded-xl font-bold text-sm transition-all duration-300"
                  style={{ background: '#d4af37', color: '#111' }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 10px 20px rgba(212, 175, 55, 0.2)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Visit MapsMyWay
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}>
          <p className="text-sm opacity-40 text-center md:text-left">
            &copy; 2017-{new Date().getFullYear()} Uttrakhand Hotels4U. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-40">
            <Link href="/privacy-policy" className="hover:text-white transition-colors no-underline text-inherit">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors no-underline text-inherit">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
