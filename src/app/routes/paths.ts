export const paths = {
  home: '/',
  cart: '/cart',
  checkout: '/checkout',
  account: '/account',
  orders: '/orders',
  productDetail: (productId = ':productId') => `/products/${productId}`,
} as const;

