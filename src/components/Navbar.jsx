import { useEffect, useState } from 'react'
import { site, navLinks } from '../data/site'
import { CoffeeIcon, WhatsAppIcon } from './Icons'

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-cream/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between lg:h-20">
        <a href="#home" className="flex items-center gap-2 font-serif text-xl font-semibold text-espresso">
          <CoffeeIcon className="h-6 w-6 text-coffee-600" />
          {site.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-coffee-700 transition-colors hover:text-coffee-500"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary hidden lg:inline-flex">
          <WhatsAppIcon className="h-4 w-4" />
          Reservasi
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-coffee-700 lg:hidden"
          aria-label="Buka menu navigasi"
          aria-expanded={open}
        >
          <span className="relative flex h-5 w-6 flex-col justify-between">
            <span className={`h-0.5 w-full bg-current transition-transform duration-300 ${open ? 'translate-y-[9px] rotate-45' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-transform duration-300 ${open ? '-translate-y-[9px] -rotate-45' : ''}`} />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-coffee-100 bg-cream/98 backdrop-blur-md transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0 border-t-0'
        }`}
      >
        <ul className="container-px flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-coffee-700 transition-colors hover:bg-coffee-50"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Reservasi via WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
