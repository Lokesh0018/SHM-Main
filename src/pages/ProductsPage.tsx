import { useState, useMemo } from 'react';
import { ProductHero } from '../components/products/ProductHero';
import { ProductCard } from '../components/products/ProductCard';
import { ProductDetailModal } from '../components/products/ProductDetailModal';
import { ProductCTA } from '../components/products/ProductCTA';
import { productsData, type ProductData } from '../data/productsData';

export function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(productsData.map((p) => p.badge)));
    return ['ALL', ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'ALL') return productsData;
    return productsData.filter((p) => p.badge === selectedCategory);
  }, [selectedCategory]);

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
          {/* Keep filtering functional, but visually compact like the reference. */}
          <div className="mb-5 flex justify-end">
            <div className="flex flex-wrap items-center justify-end gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.07em] transition-all duration-200 ${
                      active
                        ? 'border-[#008FE5] bg-[#008FE5] text-white shadow-[0_5px_14px_rgba(0,143,229,0.18)]'
                        : 'border-[#D9EAF5] bg-white text-[#526B85] hover:border-[#9DD7F4] hover:bg-[#F4FBFF] hover:text-[#008FE5]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-[18px]">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetail={setSelectedProduct}
                index={index}
              />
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

