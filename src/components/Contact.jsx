import { site } from '../data/site'
import { WhatsAppIcon, PhoneIcon, MailIcon, PinIcon, ClockIcon } from './Icons'

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

const infoItems = [
  { Icon: PinIcon, label: 'Alamat', value: site.address, href: site.mapsLink },
  { Icon: PhoneIcon, label: 'Telepon', value: site.phoneDisplay, href: `tel:${site.whatsapp}` },
  { Icon: MailIcon, label: 'Email', value: site.email, href: `mailto:${site.email}` },
]

export default function Contact() {
  return (
    <section id="lokasi" className="py-20 lg:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Lokasi & Kontak</span>
          <h2 className="section-title">Mampir & Sapa Kami</h2>
          <p className="mt-4 text-coffee-600">
            Kami tunggu kehadiranmu. Reservasi atau tanya apa saja lewat WhatsApp.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Info card */}
          <div className="reveal flex flex-col gap-6 rounded-3xl border border-coffee-100 bg-white p-8 shadow-sm">
            <ul className="flex flex-col gap-5">
              {infoItems.map(({ Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coffee-100 text-coffee-700 transition-colors group-hover:bg-coffee-700 group-hover:text-cream">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-coffee-400">{label}</span>
                      <span className="mt-0.5 block text-coffee-700 transition-colors group-hover:text-coffee-500">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="border-t border-coffee-100 pt-6">
              <div className="flex items-center gap-2 text-coffee-700">
                <ClockIcon className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wider">Jam Buka</span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-sm text-coffee-600">
                    <span>{h.day}</span>
                    <span className="font-medium text-espresso">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary mt-auto">
              <WhatsAppIcon className="h-4 w-4" />
              Chat via WhatsApp
            </a>
          </div>

          {/* Map */}
          <div className="reveal overflow-hidden rounded-3xl border border-coffee-100 shadow-sm">
            <iframe
              title="Lokasi Kopi Senja"
              src={site.mapsEmbed}
              className="h-full min-h-[360px] w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
