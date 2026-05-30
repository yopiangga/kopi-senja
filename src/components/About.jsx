import { CoffeeIcon } from './Icons'

const features = [
  { title: 'Biji Specialty', desc: 'Disangrai segar dari petani kopi lokal pilihan.' },
  { title: 'Suasana Cozy', desc: 'Interior hangat dengan pencahayaan lembut & musik tenang.' },
  { title: 'Barista Berpengalaman', desc: 'Setiap cangkir diracik dengan presisi dan cinta.' },
  { title: 'Ruang Produktif', desc: 'WiFi cepat & banyak stop kontak untuk bekerja.' },
]

export default function About() {
  return (
    <section id="tentang" className="py-20 lg:py-28">
      <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Images */}
        <div className="reveal relative">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80"
            alt="Interior cozy Kopi Senja"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl shadow-coffee-900/10"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&q=80"
            alt="Secangkir kopi hangat"
            className="absolute -bottom-8 -right-4 hidden w-44 rounded-2xl border-4 border-cream object-cover shadow-lg sm:block lg:w-52"
            loading="lazy"
          />
          <div className="absolute -left-4 top-8 hidden items-center gap-3 rounded-2xl bg-cream px-5 py-4 shadow-lg sm:flex">
            <CoffeeIcon className="h-8 w-8 text-coffee-600" />
            <div>
              <p className="font-serif text-lg font-semibold text-espresso">Est. 2020</p>
              <p className="text-xs text-coffee-500">Roasted with love</p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="reveal">
          <span className="section-eyebrow">Tentang Kami</span>
          <h2 className="section-title">
            Lebih dari Sekadar Secangkir Kopi
          </h2>
          <p className="mt-5 leading-relaxed text-coffee-600">
            Berawal dari kecintaan pada kopi dan kehangatan obrolan, Kopi Senja
            tumbuh menjadi ruang temu bagi siapa saja. Kami percaya kopi terbaik
            lahir dari biji pilihan, racikan penuh perhatian, dan suasana yang
            membuatmu betah berlama-lama.
          </p>
          <p className="mt-4 leading-relaxed text-coffee-600">
            Di sini, setiap senja terasa lebih hangat — ditemani aroma kopi yang
            baru diseduh dan senyum ramah para barista kami.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-coffee-100 bg-white/60 p-5 transition-shadow hover:shadow-md">
                <h3 className="font-semibold text-espresso">{f.title}</h3>
                <p className="mt-1 text-sm text-coffee-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
