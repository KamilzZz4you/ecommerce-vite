import { Link } from 'react-router-dom';

import { paths } from '@/app/routes/paths';
import { useCartStore } from '@/features/cart';
import { Button } from '@/shared/components/Button';
import { PageShell } from '@/shared/components/PageShell';
import { formatCurrency } from '@/shared/utils/formatCurrency';

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <PageShell title="Cart" description="Review selected products before checkout.">
      <div className="cart-list">
        {items.length === 0 ? <p>Your cart is empty.</p> : null}
        {items.map((item) => (
          <article key={item.product.id} className="cart-list__item">
            <span>{item.product.name}</span>
            <span>{item.quantity} x {formatCurrency(item.product.price)}</span>
            <Button variant="secondary" onClick={() => removeItem(item.product.id)}>
              Remove
            </Button>
          </article>
        ))}
      </div>
      {items.length > 0 ? (
        <Link to={paths.checkout} className="checkout-link">
          Continue to checkout
        </Link>
      ) : null}
    </PageShell>
  );
}

