import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="auth">
      <div className="auth-card">
        <h1>Page not found</h1>
        <p className="lead">The address does not match any page in this application.</p>
        <Link to="/">Go to the home page</Link>
      </div>
    </div>
  );
}
