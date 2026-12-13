import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';
import { useData } from '../context/DataContext';
import { ProductCategorySlug } from '../types/crystalZymes';
import { PageHero } from '../components/Layout';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { VisualAsset } from '../components/VisualAsset';

const CATEGORY_FILTERS: Array<{ label: string; slug: 'all' | ProductCategorySlug }> = [
  { label: 'All Categories', slug: 'all' },
  { label: 'Microbial Cultures', slug: 'microbial-cultures' },
  { label: 'Dairy Enzymes', slug: 'dairy-enzymes' },
  { label: 'Food Processing Enzymes', slug: 'food-processing-enzymes' },
  { label: 'Brewing Enzymes', slug: 'brewing-enzymes' },
  { label: 'Detergent Enzymes', slug: 'detergent-enzymes' },
  { label: 'Animal Feed Enzymes', slug: 'animal-feed-enzymes' }
];

export const ProductsPage: React.FC = () => {
  const { products } = useData();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategorySlug>('all');

  useEffect(() => {
    const hash = location.hash.replace('#', '') as ProductCategorySlug;
    if (hash && CATEGORY_FILTERS.some((c) => c.slug === hash)) {
      setSelectedCategory(hash);
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.hash]);

  const publishedProducts = products.filter((p) => p.isPublished);
  const filteredProducts =
    selectedCategory === 'all'
      ? publishedProducts
      : publishedProducts.filter((p) => p.categorySlug === selectedCategory);

  return (
    <>
      <SeoHead
        title="Products | Enzymes & Microbial Cultures | Crystal Zymes"
        description="Explore Crystal Zymes B2B portfolio of microbial cultures, dairy enzymes, food processing enzymes, brewing enzymes, detergent enzymes, and animal feed enzymes."
        path="/products"
      />

      <PageHero
        title="Products"
        subtitle="A B2B portfolio of specialised enzymes, microbial cultures and industrial ingredients for manufacturing applications."
        breadcrumbLabel="Products"
        backgroundImage={BRAND_ASSETS.dairyEnzymePowder}
      />

      {/* Category Filter Toolbar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div
            role="tablist"
            aria-label="Filter product categories"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-brand whitespace-nowrap ${
                    active
                      ? 'bg-[#062B45] text-white shadow-sm'
                      : 'bg-[#F4F7F9] text-[#172B3A] hover:bg-[#EAF6F8] hover:text-[#078F9C]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Catalogue */}
      <section className="py-14 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProducts.map((product) => (
              <StaggerItem key={product.id} className="flex">
                <article
                  id={product.categorySlug}
                  className="group w-full scroll-mt-24 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#062B45]/10 hover:border-[#00BFC1] transition-brand flex flex-col"
                >
                  <VisualAsset
                    imageUrl={product.imageUrl}
                    visualKey={product.visualKey}
                    alt={product.name}
                    aspectClass="aspect-[16/9]"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <h2 className="font-display font-bold text-2xl text-[#062B45] group-hover:text-[#078F9C] transition-brand">
                        {product.name}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {product.description}
                      </p>

                      <div>
                        <h3 className="font-display font-bold text-sm text-[#062B45] mb-2.5">
                          Industrial Applications
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {product.applications.map((app) => (
                            <li key={app} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#00BFC1] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-600">
                        <p>
                          <strong className="text-[#062B45]">Specifications:</strong>{' '}
                          {product.specifications || 'Contact us for product specifications.'}
                        </p>
                        <p>
                          <strong className="text-[#062B45]">Packaging:</strong>{' '}
                          {product.packaging || 'Contact us for product specifications.'}
                        </p>
                        <p>
                          <strong className="text-[#062B45]">Storage Requirements:</strong>{' '}
                          {product.storage || 'Contact us for product specifications.'}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm hover:bg-[#078F9C] hover:text-white hover:-translate-y-0.5 transition-brand"
                      >
                        <span>Request Quotation</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>

                      {product.dataSheetUrl ? (
                        <a
                          href={product.dataSheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-[#062B45] font-medium text-sm hover:border-[#00BFC1] transition-brand"
                        >
                          <FileText className="w-4 h-4 text-[#078F9C]" aria-hidden="true" />
                          <span>Product Data Sheet</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Data sheet available on enquiry
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Product Enquiry CTA */}
          <Reveal>
            <div className="bg-gradient-to-r from-[#062B45] to-[#083B5C] text-white rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Looking for a Specific Enzyme or Microbial Culture?
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl">
                  Share your application requirements with our technical team to receive verified product specifications and quotation details.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-bold text-sm hover:bg-white hover:-translate-y-0.5 transition-brand whitespace-nowrap shrink-0"
              >
                <span>Request a Product Quotation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
