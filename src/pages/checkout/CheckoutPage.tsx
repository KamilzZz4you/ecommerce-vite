import { CheckoutSummary } from '@/widgets/checkout-summary';
import { PageShell } from '@/shared/components/PageShell';

export function CheckoutPage() {
  return (
    <PageShell title="Checkout" description="Payment and shipping modules can be added inside features/checkout.">
      <CheckoutSummary />
    </PageShell>
  );
}

