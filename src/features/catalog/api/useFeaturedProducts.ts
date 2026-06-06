import { useQuery } from '@tanstack/react-query';

import { getFeaturedProducts } from '@/entities/product';

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: getFeaturedProducts,
  });
}

