import { gallery } from '../data/site'

// Varied tile sizes for a dynamic masonry-style grid.
const spans = [
  'sm:col-span-2 sm:row-span-2',
  '',
  '',
  '',
  'sm:col-span-2',
  '',
]

export default function Gallery() {
  return (
    <section id="galeri" className="py-20 lg:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Galeri</span>
          <h2 className="section-title">Suasana di Kopi Senja</h2>
          <p className="mt-4 text-coffee-600">
            Sudut-sudut hangat yang menanti untuk kamu nikmati.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
          {gallery.map((img, i) => (
            <figure
              key={img.src}
              className={`reveal group relative overflow-hidden rounded-2xl ${spans[i] || ''}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-espresso/0 transition-colors duration-300 group-hover:bg-espresso/30" />
              <figcaption className="absolute bottom-0 left-0 right-0 translate-y-full p-4 text-sm font-medium text-cream transition-transform duration-300 group-hover:translate-y-0">
                {img.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
