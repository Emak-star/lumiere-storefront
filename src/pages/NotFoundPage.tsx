import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-40 text-center">
      <p className="label-caps text-stone mb-4">404</p>
      <h1 className="font-display text-4xl italic text-bark mb-4">Page not found</h1>
      <p className="font-accent italic text-stone text-lg mb-10">
        This page seems to have disappeared into the ether
      </p>
      <Link to="/" className="btn-gold">Return home</Link>
    </div>
  )
}
