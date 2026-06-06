import { useParams } from 'react-router-dom';

import { getProductById } from '@/entities/product';
import { useCartStore } from '@/features/cart';
import { Button } from '@/shared/components/Button';
import { PageShell } from '@/shared/components/PageShell';
import { formatCurrency } from '@/shared/utils/formatCurrency';

export function ProductDetailPage() {
  const { productId = '' } = useParams();
  const addItem = useCartStore((state) => state.addItem);
  const product = getProductById(productId);

  if (!product) {
    return <PageShell title="Product not found" />;
  }

  return (
    <PageShell title={product.name} description={product.category}>
      <section className="product-detail">
        <img src={product.imageUrl} alt={product.name} />
        <div>
          <p>{formatCurrency(product.price)}</p>
          <p>Rating {product.rating} / 5</p>
          <p>{product.stock} items in stock</p>
          <Button onClick={() => addItem(product)}>Add to cart</Button>
        </div>
      </section>
    </PageShell>
  );
}

