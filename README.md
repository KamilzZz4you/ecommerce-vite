# LanShop

React Vite ecommerce scaffold dengan pendekatan scalable architecture untuk project skala menengah.

## Arsitektur

Struktur memakai layer yang jelas agar ownership dan dependency tetap rapi:

```txt
src/
  app/        # bootstrap aplikasi: provider, router, store global, style global
  pages/      # route-level screens
  widgets/    # komposisi UI besar lintas fitur, seperti header dan product grid
  features/   # use case bisnis, seperti cart, checkout, auth, catalog
  entities/   # model domain inti, seperti product, order, user
  shared/     # komponen, API client, helper, config, dan tipe reusable
```

Aturan dependency yang disarankan:

```txt
app -> pages -> widgets -> features -> entities -> shared
```

Layer bawah tidak mengimpor layer atas. Contoh: `entities/product` boleh memakai `shared`, tetapi tidak boleh mengimpor `features/cart`.

## Struktur Folder

```txt
src/
  app/
    providers/
    routes/
    store/
    styles/
  pages/
    home/
    product-detail/
    cart/
    checkout/
    account/
    orders/
    not-found/
  widgets/
    site-header/
    site-footer/
    product-grid/
    checkout-summary/
  features/
    auth/
    cart/
    checkout/
    catalog/
    orders/
  entities/
    product/
    cart/
    order/
    user/
  shared/
    api/
    assets/
    components/
    config/
    constants/
    hooks/
    lib/
    styles/
    types/
    utils/
```

## Menjalankan Project

```bash
npm install
npm run dev
```
