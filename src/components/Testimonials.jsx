import { testimonials } from '../data/site'
import { StarIcon } from './Icons'

export default function Testimonials() {
  return (
    <section id="testimoni" className="bg-espresso py-20 text-cream lg:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow text-coffee-300">Testimoni</span>
          <h2 className="section-title text-cream">Kata Mereka Tentang Kami</h2>
          <p className="mt-4 text-cream/70">
            Cerita hangat dari para pelanggan setia Kopi Senja.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="reveal flex flex-col rounded-3xl bg-coffee-800/40 p-7 ring-1 ring-cream/10 backdrop-blur"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="flex gap-1 text-coffee-300">
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon key={s} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-cream/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-coffee-300/40"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-cream">{t.name}</p>
                  <p className="text-xs text-cream/60">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
