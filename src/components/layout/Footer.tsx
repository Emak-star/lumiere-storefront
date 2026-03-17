import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-bark text-parchment mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <p className="font-display text-xl italic tracking-widest2 mb-3">Lumière</p>
          <p className="text-xs text-sand leading-relaxed max-w-xs">
            Ritual skincare, refined. Clean formulas crafted for skin that deserves intention.
          </p>
        </div>

        {[
          {
            title: 'Shop',
            links: [
              { to: '/shop/cleansers',    label: 'Cleansers' },
              { to: '/shop/serums',       label: 'Serums' },
              { to: '/shop/moisturisers', label: 'Moisturisers' },
              { to: '/shop/treatments',   label: 'Treatments' },
              { to: '/shop/sets',         label: 'Sets' },
            ],
          },
          {
            title: 'Information',
            links: [
              { to: '/', label: 'Our story' },
              { to: '/', label: 'Ingredients' },
              { to: '/', label: 'Sustainability' },
              { to: '/', label: 'Stockists' },
            ],
          },
          {
            title: 'Help',
            links: [
              { to: '/', label: 'FAQ' },
              { to: '/', label: 'Shipping & returns' },
              { to: '/', label: 'Contact us' },
              { to: '/', label: 'Privacy policy' },
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <p className="label-caps text-sand mb-4">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-xs text-sand/70 hover:text-parchment transition-colors tracking-wide">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-stone/40 max-w-7xl mx-auto px-6 py-5 flex flex-wrap justify-between gap-3">
        <p className="text-xs text-sand/50">© {new Date().getFullYear()} Lumière. All rights reserved.</p>
        <p className="text-xs text-sand/50">Built with React · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  )
}
