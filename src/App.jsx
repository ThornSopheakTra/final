import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AuthLayout from './components/layout/AuthLayout';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import NotFound from './pages/NotFound';
import { FLAT_NAV, firstAllowedPath } from './config/navigation';
import { useAuth } from './hooks/useAuth';
import { usePermission } from './hooks/usePermission';
import DashboardPage from './features/dashboard/DashboardPage';
import POSPage from './features/sales/pos/POSPage';
import ProductsPage from './features/catalog/products/ProductsPage';
import TransactionsPage from './features/sales/transactions/TransactionsPage';
import CustomersPage from './features/sales/customers/CustomersPage';
import CategoriesPage from './features/catalog/categories/CategoriesPage';
import PromotionsPage from './features/catalog/promotions/PromotionsPage';
import StockOverviewPage from './features/inventory/stock-overview/StockOverviewPage';
import StockAdjustmentsPage from './features/inventory/stock-adjustments/StockAdjustmentsPage';
import StockMovementsPage from './features/inventory/stock-movements/StockMovementsPage';
import LowStockAlertsPage from './features/inventory/low-stock-alerts/LowStockAlertsPage';
import PurchasesPage from './features/procurement/purchases/PurchasesPage';
import SuppliersPage from './features/procurement/suppliers/SuppliersPage';
import ShiftsPage from './features/operations/shifts/ShiftsPage';
import EmployeesPage from './features/operations/employees/EmployeesPage';
import BranchesPage from './features/operations/branches/BranchesPage';
import ReportsPage from './features/reports/ReportsPage';

const PAGES = {
  '/dashboard': <DashboardPage />,
  '/sales/pos': <POSPage />,
  '/catalog/products': <ProductsPage />,
  '/sales/transactions': <TransactionsPage />,
  '/sales/customers': <CustomersPage />,
  '/catalog/categories': <CategoriesPage />,
  '/catalog/promotions': <PromotionsPage />,
  '/inventory/stock-overview': <StockOverviewPage />,
  '/inventory/stock-adjustments': <StockAdjustmentsPage />,
  '/inventory/stock-movements': <StockMovementsPage />,
  '/inventory/low-stock-alerts': <LowStockAlertsPage />,
  '/procurement/purchases': <PurchasesPage />,
  '/procurement/suppliers': <SuppliersPage />,
  '/operations/shifts': <ShiftsPage />,
  '/operations/employees': <EmployeesPage />,
  '/operations/branches': <BranchesPage />,
  '/reports': <ReportsPage />,
};

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}

function RequirePermission({ permission, children }) {
  const { can } = usePermission();
  return can(permission) ? children : <Navigate to="/" replace />;
}

function Home() {
  const { can } = usePermission();
  const target = firstAllowedPath(can);
  if (target) return <Navigate to={target} replace />;
  return <p>Your role has no access to any section. Contact an administrator.</p>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>
      <Route element={<RequireAuth><MainLayout /></RequireAuth>}>
        <Route index element={<Home />} />
        {FLAT_NAV.map(({ path, permission }) => (
          <Route
            key={path}
            path={path}
            element={<RequirePermission permission={permission}>{PAGES[path]}</RequirePermission>}
          />
        ))}
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
