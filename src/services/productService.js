import { createResource } from './api';

export const productService = createResource('/products');
export const categoryService = createResource('/categories');
export const promotionService = createResource('/promotions');
