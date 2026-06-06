import { type Product } from '../types/product';

export const productFixtures: Product[] = [
  {
    id: 'prd-001',
    name: 'Everyday Canvas Tote',
    slug: 'everyday-canvas-tote',
    price: 249000,
    imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    rating: 4.8,
    stock: 24,
  },
  {
    id: 'prd-002',
    name: 'Ribbed Knit Overshirt',
    slug: 'ribbed-knit-overshirt',
    price: 389000,
    imageUrl: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
    category: 'Apparel',
    rating: 4.6,
    stock: 12,
  },
  {
    id: 'prd-003',
    name: 'Minimal Desk Lamp',
    slug: 'minimal-desk-lamp',
    price: 519000,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    rating: 4.9,
    stock: 8,
  },
];

