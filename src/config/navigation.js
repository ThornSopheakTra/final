export const NAVIGATION = [
  { title: null, items: [{ label: 'Dashboard', path: '/dashboard', permission: 'dashboard.view' }] },
  {
    title: 'Sales',
    items: [
      { label: 'Point of sale', path: '/sales/pos', permission: 'pos.use' },
      { label: 'Transactions', path: '/sales/transactions', permission: 'sales.view' },
      { label: 'Customers', path: '/sales/customers', permission: 'sales.view' },
    ],
  },
  {
    title: 'Catalog',
    items: [
      { label: 'Products', path: '/catalog/products', permission: 'catalog.view' },
      { label: 'Categories', path: '/catalog/categories', permission: 'catalog.view' },
      { label: 'Promotions', path: '/catalog/promotions', permission: 'catalog.view' },
    ],
  },
  {
    title: 'Inventory',
    items: [
      { label: 'Stock overview', path: '/inventory/stock-overview', permission: 'inventory.view' },
      { label: 'Stock adjustments', path: '/inventory/stock-adjustments', permission: 'inventory.view' },
      { label: 'Stock movements', path: '/inventory/stock-movements', permission: 'inventory.view' },
      { label: 'Low-stock alerts', path: '/inventory/low-stock-alerts', permission: 'inventory.view' },
    ],
  },
  {
    title: 'Procurement',
    items: [
      { label: 'Purchases', path: '/procurement/purchases', permission: 'procurement.view' },
      { label: 'Suppliers', path: '/procurement/suppliers', permission: 'procurement.view' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Shifts', path: '/operations/shifts', permission: 'shifts.view' },
      { label: 'Employees', path: '/operations/employees', permission: 'operations.view' },
      { label: 'Branches', path: '/operations/branches', permission: 'operations.view' },
    ],
  },
  { title: null, items: [{ label: 'Reports', path: '/reports', permission: 'reports.view' }] },
];

export const FLAT_NAV = NAVIGATION.flatMap((section) => section.items);

export const firstAllowedPath = (can) => FLAT_NAV.find((item) => can(item.permission))?.path ?? null;
