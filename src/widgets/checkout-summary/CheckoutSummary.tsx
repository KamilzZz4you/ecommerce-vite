import { useCartStore } from '@/features/cart';
import { formatCurrency } from '@/shared/utils/formatCurrency';

export function CheckoutSummary() {
  const items = useCartStore((state) => state.items);
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <aside className="checkout-summary">
      <h2>Order summary</h2>
      <p>{items.length} item types</p>
      <strong>{formatCurrency(total)}</strong>
    </aside>
  );
}

