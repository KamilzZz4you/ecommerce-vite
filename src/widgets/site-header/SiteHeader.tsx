import { Link, NavLink } from 'react-router-dom';

import { paths } from '@/app/routes/paths';
import { useCartStore } from '@/features/cart';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-full px-3 py-2 text-sm font-semibold transition',
    isActive ? 'bg-pink-500 text-white shadow-md shadow-pink-500/20' : 'text-pink-800 hover:bg-white hover:text-pink-600',
  ].join(' ');

export function SiteHeader() {
  const cartCount = useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0));

  return (
    <header className="mx-auto flex w-[min(1120px,calc(100%_-_32px))] flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
      <Link to={paths.home} className="flex items-center gap-3 text-pink-950">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-pink-500 text-base font-black text-white shadow-lg shadow-pink-500/25">
          L
        </span>
        <span className="text-xl font-black tracking-normal">LanShop</span>
      </Link>
      <nav className="flex flex-wrap items-center gap-2" aria-label="Main navigation">
        <NavLink to={paths.orders} className={navLinkClass}>
          Orders
        </NavLink>
        <NavLink to={paths.account} className={navLinkClass}>
          Account
        </NavLink>
        <NavLink to={paths.cart} className={navLinkClass}>
          Cart ({cartCount})
        </NavLink>
      </nav>
    </header>
  );
}
