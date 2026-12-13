import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';
import { useData } from '../context/DataContext';
import { PageHero } from '../components/Layout';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { VisualAsset } from '../components/VisualAsset';

const INDUSTRY_PRODUCT_HASH: Record<string, string> = {
  'dairy-fermented-foods': 'dairy-enzymes',
  'brewing-beverage': 'brewing-enzymes',
  'food-processing-bakery': 'food-processing-enzymes',
  'detergent-cleaning': 'detergent-enzymes',
  'animal-feed-nutrition': 'animal-feed-enzymes'
};

export const IndustriesPage: React.FC = () => {
  const { industries } = useData();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  return (
    <>
      <SeoHead
        title="Industries & Solutions | Crystal Zymes Biotechnology"
        description="Specialised biotechnology and enzyme solutions for dairy, brewing, food processing, bakery, detergent, and animal feed manufacturers in Nigeria."
        path="/industries"
      />

      <PageHero
        title="Industries & Solutions"
        subtitle="Specialised biotechnology and ingredient solutions for modern manufacturing."
        breadcrumbLabel="Industries & Solutions"
        backgroundImage={BRAND_ASSETS.bioreactorFacility}
      />

      {/* Quick Anchor Navigation */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {industries.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.slug}`}
                className="px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium bg-[#F4F7F9] text-[#062B45] hover:bg-[#EAF6F8] hover:text-[#078F9C] transition-brand whitespace-nowrap"
              >
                {ind.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Industry Sections */}
      <section className="py-14 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {industries.map((ind, idx) => {
            const productHash = INDUSTRY_PRODUCT_HASH[ind.slug] || '';
            return (
              <Reveal key={ind.id} delay={0.04}>
                <article
                  id={ind.slug}
                  className="group scroll-mt-24 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#062B45]/10 transition-brand"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`lg:col-span-5 ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <VisualAsset
                        imageUrl={ind.imageUrl}
                        visualKey={ind.visualKey}
                        alt={ind.title}
                        aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                        imgClassName="group-hover:scale-105"
                        className="min-h-[250px]"
                      />
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="text-xs font-semibold tracking-wider uppercase text-[#078F9C]">
                          0{idx + 1}. Industry Solution
                        </div>
                        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
                          {ind.title}
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                          {ind.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3">
                          <div>
                            <h3 className="font-display font-bold text-sm text-[#062B45] mb-3">
                              Key Applications
                            </h3>
                            <ul className="space-y-2">
                              {ind.applications.map((app) => (
                                <li
                                  key={app}
                                  className="flex items-start gap-2 text-sm text-slate-700"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#00BFC1] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{app}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-display font-bold text-sm text-[#062B45] mb-3">
                              Related Product Categories
                            </h3>
                            <ul className="space-y-2 text-sm text-slate-700">
                              {ind.relatedCategories.map((cat) => (
                                <li key={cat} className="flex items-start gap-2">
                                  <span
                                    className="text-[#078F9C] font-bold leading-5"
                                    aria-hidden="true"
                                  >
                                    &bull;
                                  </span>
                                  <span>{cat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                        <Link
                          to={productHash ? `/products#${productHash}` : '/products'}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#062B45] text-white font-semibold text-sm hover:bg-[#083B5C] hover:-translate-y-0.5 transition-brand"
                        >
                          <span>Explore Products</span>
                          <ArrowRight className="w-4 h-4 text-[#00BFC1]" aria-hidden="true" />
                        </Link>
                        <Link
                          to={`/contact?industry=${encodeURIComponent(ind.title)}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm hover:bg-[#078F9C] hover:text-white hover:-translate-y-0.5 transition-brand"
                        >
                          <span>Make an Enquiry</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
};
