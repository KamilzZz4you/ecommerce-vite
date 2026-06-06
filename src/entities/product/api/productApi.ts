import { productFixtures } from '../model/productFixtures';
import { type Product } from '../types/product';

export function getFeaturedProducts(): Product[] {
  return productFixtures;
}

export function getProductById(productId: string): Product | undefined {
  return productFixtures.find((product) => product.id === productId);
}
