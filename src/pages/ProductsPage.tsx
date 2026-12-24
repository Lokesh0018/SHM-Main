import { matchesCatalog } from '../data/catalogSearch';
import { useState, useMemo } from 'react';
import { ProductHero } from '../components/products/ProductHero';
import { ProductCard } from '../components/products/ProductCard';
import { ProductDetailModal } from '../components/products/ProductDetailModal';
import { ProductCTA } from '../components/products/ProductCTA';
import { productsData, productGroups, type ProductData, type ProductGroupId } from '../data/productsData';

export function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<ProductGroupId | 'ALL'>('ALL');

  const [query, setQuery] = useState('');
  /** Groups with their products, in catalogue order (empty groups dropped). */
  const groups = useMemo(
    () =>
      productGroups
        .map((g) => ({ ...g, products: productsData.filter((p) => p.group === g.id && matchesCatalog(query, [
          g.label, p.name, p.slug, p.tagline, p.fullDescription, ...p.targetAudience,
          ...p.techHighlights, ...p.keyCapabilities.map(c => c.title), ...p.howItWorks.map(step => step.description),
          ...(['ai-vision', 'analytics', 'safety', 'vehicles'].includes(g.id) ? ['CCTV'] : []),
        ])) }))
        .filter((g) => g.products.length > 0),
    [query]
  );

  const visibleGroups = groups.filter(g => selectedGroup === 'ALL' || g.id === selectedGroup);
  const count = visibleGroups.reduce((total, g) => total + g.products.length, 0);

  return (
    <main className="w-full overflow-hidden bg-white text-left text-[#0B2340]">
      {/* EXACT REFERENCE HERO */}
      <ProductHero
        onSelectProduct={(productId) => {
          const product = productsData.find((p) => p.id === productId);
          if (product) setSelectedProduct(product);
        }}
      />

      {/* PRODUCT CARDS — no duplicate heading / no extra white block */}
      <section id="product-catalog" className="relative w-full scroll-mt-24 bg-white px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-7 lg:px-8 lg:pb-12 lg:pt-7">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(#9BD7F5 0.7px, transparent 0.7px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(to bottom, black 0%, black 75%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 75%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input type="search" aria-label="Search products" placeholder="Search products, features or industries"
              className="min-w-0 flex-1 basis-72 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-sky-600"
              value={query} onChange={e => setQuery(e.target.value)} />
            <span role="status" className="text-sm">{count ? count + (count === 1 ? ' product' : ' products') : 'No matching products'}</span>
            {(query || selectedGroup !== 'ALL') && <button type="button" className="p-2 text-sm font-semibold text-sky-800 underline"
              onClick={() => { setQuery(''); setSelectedGroup('ALL'); }}>Clear filters</button>}
          </div>
          <div className="mb-8 flex justify-center sm:justify-start">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start" role="group" aria-label="Filter products by category">
              {[{ id: 'ALL' as const, label: 'All Products', count: groups.reduce((n, g) => n + g.products.length, 0) }, ...productGroups.map((g) => ({ id: g.id, label: g.label, count: groups.find(item => item.id === g.id)?.products.length ?? 0 }))].map((opt) => {
                const active = selectedGroup === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedGroup(opt.id)}
                    className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.07em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008FE5]/50 ${
                      active
                        ? 'border-[#008FE5] bg-[#008FE5] text-white shadow-[0_5px_14px_rgba(0,143,229,0.18)]'
                        : 'border-[#D9EAF5] bg-white text-[#526B85] hover:border-[#9DD7F4] hover:bg-[#F4FBFF] hover:text-[#008FE5]'
                    }`}
                  >
                    {opt.label}
                    <span className={`rounded-full px-1.5 py-px text-[9px] ${active ? 'bg-white/20 text-white' : 'bg-[#EAF7FE] text-[#007DDD]'}`}>{opt.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-14 sm:space-y-16">
            {visibleGroups.map((group) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="mb-6 flex flex-col gap-2 border-b border-[#D9EAF5] pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#008FE5]">
                      {group.products.length} {group.products.length === 1 ? 'Product' : 'Products'}
                    </span>
                    <h2 id={`group-${group.id}`} className="font-montserrat text-[22px] font-extrabold tracking-[-0.02em] text-[#082B55] sm:text-[26px]">
                      {group.label}
                    </h2>
                  </div>
                  <p className="max-w-[520px] text-[13px] font-medium leading-relaxed text-[#4A6F97] sm:text-right">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[18px]">
                  {group.products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetail={setSelectedProduct}
                      index={index % 4}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <ProductCTA />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}

export default ProductsPage;

