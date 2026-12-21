import { createResource } from './api';

export const stockOverviewService = createResource('/inventory/stock');
export const adjustmentService = createResource('/inventory/adjustments');
export const movementService = createResource('/inventory/movements');
export const lowStockService = createResource('/inventory/low-stock');
