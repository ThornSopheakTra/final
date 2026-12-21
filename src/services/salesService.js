import { createResource } from './api';

export const transactionService = createResource('/sales');
export const customerService = createResource('/customers');
