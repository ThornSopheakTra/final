import Button from '../common/Button';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar({ onMenu }) {
  const { user, logout } = useAuth();
  return (
    <header className="navbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">☰</button>
      <div className="navbar-user">
        <span className="user-name">{user?.name}</span>
        <span className="user-role">{user?.role}</span>
        <Button variant="ghost" onClick={logout}>Sign out</Button>
      </div>
    </header>
  );
}
