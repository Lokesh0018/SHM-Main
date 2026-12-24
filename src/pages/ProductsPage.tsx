import { matchesCatalog } from '../data/catalogSearch';
import { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import { ProductHero } from '../components/products/ProductHero';
import { ProductCard } from '../components/products/ProductCard';
import { ProductDetailModal } from '../components/products/ProductDetailModal';
import { productsData, productGroups, type ProductData, type ProductGroupId } from '../data/productsData';

/** Grid columns at the current width; matches grid-cols-1 / sm:2 / lg:3 / xl:4 below. */
const COLUMN_QUERIES: [string, number][] = [
  ['(min-width: 1280px)', 4],
  ['(min-width: 1024px)', 3],
  ['(min-width: 640px)', 2],
];

function readColumns() {
  if (typeof window === 'undefined') return 4;
  return COLUMN_QUERIES.find(([q]) => window.matchMedia(q).matches)?.[1] ?? 1;
}

function useGridColumns() {
  const [columns, setColumns] = useState(readColumns);
  useEffect(() => {
    const lists = COLUMN_QUERIES.map(([q]) => window.matchMedia(q));
    const update = () => setColumns(readColumns());
    lists.forEach((l) => l.addEventListener('change', update));
    return () => lists.forEach((l) => l.removeEventListener('change', update));
  }, []);
  return columns;
}

/**
 * Checkerboard: light and dark cards alternate along each row and down each column,
 * starting light at the top left of every group. One column simply alternates.
 */
function isDarkPlacement(index: number, columns: number) {
  const row = Math.floor(index / columns);
  const col = index % columns;
  return (row + col) % 2 === 1;
}

export function ProductsPage() {
  const columns = useGridColumns();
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
            <label className="relative min-w-0 flex-1 basis-72">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
              <input type="search" aria-label="Search products" placeholder="Search products, features or industries"
                className="w-full rounded-xl border border-[#D9EAF5] bg-white py-3 pl-11 pr-4 text-[15px] text-[#0B2340] shadow-[0_4px_14px_rgba(11,35,64,0.04)] transition-colors duration-200 placeholder:text-[#64748B] hover:border-[#9DD7F4] focus:border-[#008FE5] focus:outline-none focus:ring-2 focus:ring-[#008FE5]/25"
                value={query} onChange={e => setQuery(e.target.value)} />
            </label>
            <span role="status" className="text-sm font-medium text-[#475569]">{count ? count + (count === 1 ? ' product' : ' products') : 'No matching products'}</span>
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
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008FE5]/50 ${
                      active
                        ? 'border-[#008FE5] bg-[#008FE5] text-white shadow-[0_5px_14px_rgba(0,143,229,0.18)]'
                        : 'border-[#D9EAF5] bg-white text-[#526B85] hover:border-[#9DD7F4] hover:bg-[#F4FBFF] hover:text-[#008FE5]'
                    }`}
                  >
                    {opt.label}
                    <span className={`rounded-full px-2 py-px text-[11px] font-bold tabular-nums ${active ? 'bg-white/20 text-white' : 'bg-[#EAF7FE] text-[#007DDD]'}`}>{opt.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-14 sm:space-y-16">
            {visibleGroups.map((group) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="mb-6 border-b border-[#D9EAF5] pb-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="h-6 w-1 rounded-full bg-[#008FE5]" aria-hidden="true" />
                    <h2 id={`group-${group.id}`} className="font-montserrat text-[22px] font-extrabold tracking-[-0.02em] text-[#082B55] sm:text-[26px]">
                      {group.label}
                    </h2>
                    <span className="rounded-full border border-[#BFE3F6] bg-[#EAF7FE] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#007DDD]">
                      {group.products.length} {group.products.length === 1 ? 'product' : 'products'}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-[640px] pl-4 text-[14px] font-medium leading-relaxed text-[#4A6F97]">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-[18px]">
                  {group.products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetail={setSelectedProduct}
                      index={index % columns}
                      dark={isDarkPlacement(index, columns)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}

export default ProductsPage;

