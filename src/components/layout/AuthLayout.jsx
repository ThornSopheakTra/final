import { Outlet } from 'react-router-dom';
import { APP_NAME } from '../../utils/constants';

export default function AuthLayout() {
  return (
    <div className="auth">
      <div className="auth-card">
        <p className="auth-brand">{APP_NAME}</p>
        <Outlet />
      </div>
    </div>
  );
}
