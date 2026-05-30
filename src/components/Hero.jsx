import { site } from '../data/site'
import { WhatsAppIcon } from './Icons'

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image + warm overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1600&q=80"
          alt="Suasana hangat Kopi Senja"
          className="h-full w-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/30" />
      </div>

      <div className="container-px relative z-10 pt-24">
        <div className="max-w-2xl">
          <p className="section-eyebrow animate-fade-in text-coffee-200">☕ Coffeeshop · Bandung</p>
          <h1 className="animate-fade-up font-serif text-4xl font-semibold leading-[1.1] text-cream sm:text-5xl lg:text-6xl">
            Kehangatan dalam <span className="text-coffee-300">Setiap Cangkir</span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-cream/85 [animation-delay:120ms] sm:text-lg">
            {site.name} hadir dengan kopi specialty, suasana cozy, dan tempat
            ternyaman untuk bekerja, berbincang, maupun menikmati senja.
          </p>
          <div className="mt-9 flex flex-wrap gap-4 animate-fade-up [animation-delay:240ms]">
            <a href="#menu" className="btn-primary">
              Lihat Menu
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline border-cream/40 text-cream hover:border-cream hover:bg-cream/10"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Pesan Sekarang
            </a>
          </div>

          {/* Quick stats */}
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 animate-fade-up [animation-delay:360ms]">
            {[
              ['4.9★', 'Rating Pengunjung'],
              ['30+', 'Pilihan Menu'],
              ['5 Thn', 'Menyajikan Kopi'],
            ].map(([num, label]) => (
              <div key={label}>
                <dt className="font-serif text-2xl font-semibold text-cream">{num}</dt>
                <dd className="text-xs uppercase tracking-wider text-cream/60">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#tentang"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/70 transition-colors hover:text-cream sm:flex"
        aria-label="Gulir ke bawah"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-cream/40 p-1">
          <span className="h-2 w-1 animate-float rounded-full bg-cream/70" />
        </span>
      </a>
    </section>
  )
}
