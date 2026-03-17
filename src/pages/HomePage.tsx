import { Link } from 'react-router-dom'
import { getFeaturedProducts, imgUrl } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'

const CATEGORIES = [
  { slug: 'cleansers',     label: 'Cleansers',     img: 'photo-1556228578-0d85b1a4d571' },
  { slug: 'serums',        label: 'Serums',         img: 'photo-1620916566398-39f1143ab7be' },
  { slug: 'moisturisers',  label: 'Moisturisers',   img: 'photo-1598440947619-2c35fc9aa908' },
  { slug: 'treatments',    label: 'Treatments',     img: 'photo-1596755389378-c31d21fd1273' },
]

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linen">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-36 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="label-caps mb-5">New arrivals · Spring 2025</p>
            <h1 className="font-display text-4xl md:text-6xl italic text-bark leading-[1.1] tracking-tight mb-6">
              Skincare that feels<br />like a ritual
            </h1>
            <p className="font-accent text-lg text-stone italic leading-relaxed mb-10 max-w-md">
              Clean formulas, elegant results. Crafted for skin that deserves intention.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-gold">
                Shop the collection
              </Link>
              <Link to="/shop/sets" className="btn-outline">
                Discover sets
              </Link>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="aspect-[4/5] overflow-hidden bg-sand">
              <img
                src={imgUrl('photo-1556228578-0d85b1a4d571', 'lg')}
                alt="Lumière Velvet Cleansing Balm"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-parchment border border-sand px-6 py-4">
              <p className="font-display italic text-bark text-sm">Bestseller</p>
              <p className="label-caps text-stone text-[10px] mt-0.5">Velvet Cleansing Balm · £38</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category nav */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="label-caps text-center mb-10">Shop by concern</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop/${cat.slug}`}
              className="group relative overflow-hidden aspect-[3/4] bg-linen block"
            >
              <img
                src={imgUrl(cat.img, 'md')}
                alt={cat.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-image group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-bark/20 group-hover:bg-bark/30 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display italic text-parchment text-lg">{cat.label}</p>
                <p className="label-caps text-parchment/70 text-[10px] mt-1">Explore →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="label-caps mb-2">Hand picked</p>
            <h2 className="font-display text-2xl md:text-3xl italic text-bark">
              Your ritual, curated
            </h2>
          </div>
          <Link to="/shop" className="label-caps text-stone hover:text-bark transition-colors hidden sm:block">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {featured.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Brand story strip */}
      <section className="bg-bark text-parchment py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="label-caps text-sand mb-6">Our philosophy</p>
          <p className="font-accent text-2xl md:text-3xl italic leading-relaxed text-parchment/90">
            &ldquo;We believe skincare should be a moment of intention — not a chore to rush through. Every formula we make starts with the question: does this actually work, and does it feel beautiful to use?&rdquo;
          </p>
          <p className="label-caps text-sand/60 mt-8">Lumière, founded 2021</p>
        </div>
      </section>

      {/* Second featured row */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-2xl md:text-3xl italic text-bark">
            New in the ritual
          </h2>
          <Link to="/shop" className="label-caps text-stone hover:text-bark transition-colors hidden sm:block">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {featured.slice(4, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  )
}
