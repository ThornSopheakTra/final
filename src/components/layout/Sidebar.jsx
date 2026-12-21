import { NavLink } from 'react-router-dom';
import { NAVIGATION } from '../../config/navigation';
import { usePermission } from '../../hooks/usePermission';
import { APP_NAME } from '../../utils/constants';

export default function Sidebar({ open, onNavigate }) {
  const { can } = usePermission();
  const sections = NAVIGATION
    .map((s) => ({ ...s, items: s.items.filter((i) => can(i.permission)) }))
    .filter((s) => s.items.length > 0);

  return (
    <aside className={`sidebar ${open ? 'is-open' : ''}`}>
      <div className="brand">
        <span>{APP_NAME}</span>
        <button className="icon-btn sidebar-close" onClick={onNavigate} aria-label="Close menu">×</button>
      </div>
      <nav>
        {sections.map((s) => (
          <div className="nav-section" key={s.title ?? s.items[0].path}>
            {s.title && <p className="nav-title">{s.title}</p>}
            {s.items.map((i) => (
              <NavLink
                key={i.path}
                to={i.path}
                onClick={onNavigate}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {i.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
