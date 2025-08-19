import { Link, useRouteError } from 'react-router-dom'

export default function NotFound() {
  const err = useRouteError()
  return (
    <div className="container not-found">
      <h1>Oops!</h1>
      <p>We couldn't find that page.</p>
      {err && <pre className="error">{err.statusText || err.message}</pre>}
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  )
}
