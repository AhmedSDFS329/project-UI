import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-brandMuted">Page not found.</p>
      <Link to="/" className="mt-4 inline-block text-brandAccent underline">
        Back to home
      </Link>
    </div>
  )
}