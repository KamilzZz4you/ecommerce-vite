import { Route, Routes } from 'react-router-dom';

import { paths } from './paths';
import { AccountPage } from '@/pages/account';
import { CartPage } from '@/pages/cart';
import { CheckoutPage } from '@/pages/checkout';
import { HomePage } from '@/pages/home';
import { NotFoundPage } from '@/pages/not-found';
import { OrdersPage } from '@/pages/orders';
import { ProductDetailPage } from '@/pages/product-detail';
import { SiteFooter } from '@/widgets/site-footer';
import { SiteHeader } from '@/widgets/site-header';

export function AppRouter() {
  return (
    <>
      <SiteHeader />
      <main className="app-main">
        <Routes>
          <Route index element={<HomePage />} />
          <Route path={paths.productDetail()} element={<ProductDetailPage />} />
          <Route path={paths.cart} element={<CartPage />} />
          <Route path={paths.checkout} element={<CheckoutPage />} />
          <Route path={paths.account} element={<AccountPage />} />
          <Route path={paths.orders} element={<OrdersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

