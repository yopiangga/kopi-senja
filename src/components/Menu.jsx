import { menu, site } from '../data/site'
import { WhatsAppIcon } from './Icons'

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Halo Kopi Senja! Saya ingin memesan menu.')}`

export default function Menu() {
  return (
    <section id="menu" className="bg-coffee-50/60 py-20 lg:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Menu Unggulan</span>
          <h2 className="section-title">Favorit Para Pelanggan</h2>
          <p className="mt-4 text-coffee-600">
            Racikan terbaik kami, dari kopi signature hingga teman ngopimu.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((item, i) => (
            <article
              key={item.name}
              className="reveal group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-coffee-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {item.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-coffee-700/90 px-3 py-1 text-xs font-medium text-cream backdrop-blur">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-espresso">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-coffee-500">{item.desc}</p>
                </div>
                <span className="shrink-0 rounded-full bg-coffee-100 px-3 py-1 text-sm font-semibold text-coffee-700">
                  {item.price}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <WhatsAppIcon className="h-4 w-4" />
            Pesan Lewat WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
