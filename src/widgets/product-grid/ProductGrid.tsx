import { ProductCard } from '@/entities/product';
import { useFeaturedProducts } from '@/features/catalog';

export function ProductGrid() {
  const { data: products = [], isLoading } = useFeaturedProducts();

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

