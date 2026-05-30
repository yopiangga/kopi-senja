import { site, navLinks } from '../data/site'
import { CoffeeIcon, InstagramIcon, TikTokIcon } from './Icons'

export default function Footer() {
  const year = 2026 // tahun berjalan

  return (
    <footer className="bg-coffee-900 text-cream/70">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 font-serif text-xl font-semibold text-cream">
              <CoffeeIcon className="h-6 w-6 text-coffee-300" />
              {site.name}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline}. Coffeeshop cozy dengan kopi specialty dan suasana
              hangat di jantung kota Bandung.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Kopi Senja"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-coffee-800 text-cream transition-colors hover:bg-coffee-700"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Kopi Senja"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-coffee-800 text-cream transition-colors hover:bg-coffee-700"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-semibold text-cream">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-coffee-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-cream">Kontak</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>{site.address}</li>
              <li>
                <a href={`tel:${site.whatsapp}`} className="transition-colors hover:text-coffee-300">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-coffee-300">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-coffee-800 pt-6 text-center text-xs sm:flex-row sm:text-left">
          <p>© {year} {site.name}. Seluruh hak cipta dilindungi.</p>
          <p>Dibuat dengan ❤️ &amp; kopi di Bandung.</p>
        </div>
      </div>
    </footer>
  )
}
