import { ProductGrid } from '@/widgets/product-grid';

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-y border-pink-100 bg-pink-50 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.92),rgba(251,207,232,0.72)_44%,rgba(219,39,119,0.12))]" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-pink-200 bg-white/85 px-4 py-2 text-sm font-bold text-pink-700 shadow-sm shadow-pink-200/70">
              LanShop petal edit
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-normal text-pink-950 sm:text-6xl lg:text-7xl">
              Soft picks for everyday shopping.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-pink-900/75">
              Discover curated bags, apparel, and home objects wrapped in a fresh pink petal storefront.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex rounded-full bg-pink-500 px-7 py-4 text-base font-black text-white shadow-xl shadow-pink-500/25 transition hover:-translate-y-0.5 hover:bg-pink-600"
              >
                Shop now
              </a>
              <span className="text-sm font-semibold text-pink-700">Free shipping on selected drops</span>
            </div>
          </div>

          <div className="relative min-h-[420px]">
            <div className="absolute right-0 top-0 h-72 w-60 overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-pink-500/20 sm:h-80 sm:w-72">
              <img
                src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80"
                alt="Canvas tote product"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 h-72 w-64 overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-pink-500/20 sm:h-80 sm:w-72">
              <img
                src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80"
                alt="Knit apparel product"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-12 right-6 rounded-2xl bg-pink-500 px-5 py-4 text-white shadow-xl shadow-pink-500/25">
              <p className="text-sm font-bold">Curated picks</p>
              <p className="mt-1 text-2xl font-black">3 drops</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto w-[min(1120px,calc(100%_-_32px))] scroll-mt-8 py-14">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-normal text-pink-500">Featured products</p>
            <h2 className="mt-2 text-3xl font-black text-pink-950 sm:text-4xl">Shop the edit</h2>
          </div>
          <p className="max-w-md text-pink-900/70">A compact catalog section stays below the hero so LanShop remains useful as an ecommerce starter.</p>
        </div>
        <ProductGrid />
      </section>
    </>
  );
}
