import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  HelpCircle,
  Search
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';
import { useData } from '../context/DataContext';
import { ResourceType } from '../types/crystalZymes';
import { PageHero } from '../components/Layout';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

const RESOURCE_CATEGORIES: Array<'All' | ResourceType> = [
  'All',
  'Product Data Sheets',
  'Application Guides',
  'Technical Articles',
  'Frequently Asked Questions'
];

function getTypeIcon(type: ResourceType) {
  switch (type) {
    case 'Product Data Sheets':
      return FileText;
    case 'Application Guides':
      return BookOpen;
    case 'Frequently Asked Questions':
      return HelpCircle;
    case 'Technical Articles':
    default:
      return FileText;
  }
}

export const ResourcesPage: React.FC = () => {
  const { resources } = useData();
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ResourceType>('All');

  const publishedResources = useMemo(
    () => resources.filter((r) => r.isPublished),
    [resources]
  );

  const selectedArticle = useMemo(
    () => (slug ? publishedResources.find((r) => r.slug === slug) : undefined),
    [slug, publishedResources]
  );

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedResources.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.type === activeCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [publishedResources, activeCategory, searchQuery]);

  if (slug && selectedArticle) {
    return (
      <>
        <SeoHead
          title={`${selectedArticle.title} | Technical Resources | Crystal Zymes`}
          description={selectedArticle.summary}
          path={`/resources/${selectedArticle.slug}`}
        />
        <PageHero
          title={selectedArticle.title}
          subtitle={`${selectedArticle.type} · ${selectedArticle.readingTime}`}
          breadcrumbLabel="Resources"
          backgroundImage={BRAND_ASSETS.labResearch}
        />
        <section className="py-12 lg:py-16 bg-[#F4F7F9]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <button
                type="button"
                onClick={() => navigate('/resources')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#078F9C] hover:text-[#062B45] transition-brand"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Technical Resources</span>
              </button>
            </div>

            <Reveal>
              <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#078F9C]">{selectedArticle.type}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{selectedArticle.readingTime}</span>
                </div>

                <p className="text-lg font-medium text-[#062B45] leading-relaxed">
                  {selectedArticle.summary}
                </p>

                <div className="border-t border-slate-100 pt-6 space-y-4 text-base text-slate-700 leading-relaxed whitespace-pre-line">
                  {selectedArticle.content}
                </div>

                {selectedArticle.pdfUrl && (
                  <div className="pt-6 border-t border-slate-100">
                    <a
                      href={selectedArticle.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={selectedArticle.pdfFileName || undefined}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#062B45] text-white font-semibold text-sm hover:bg-[#083B5C] transition-brand"
                    >
                      <Download className="w-4 h-4 text-[#00BFC1]" aria-hidden="true" />
                      <span>
                        Download PDF{selectedArticle.pdfFileName ? ` (${selectedArticle.pdfFileName})` : ''}
                      </span>
                    </a>
                  </div>
                )}

                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-slate-600">
                    Need product-specific guidance or verified documentation?
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm hover:bg-[#078F9C] hover:text-white transition-brand whitespace-nowrap"
                  >
                    <span>Contact Our Technical Team</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      </>
    );
  }

  if (slug && !selectedArticle) {
    return (
      <>
        <SeoHead
          title="Resource Not Found | Crystal Zymes"
          description="The requested technical resource could not be found."
          path={`/resources/${slug}`}
        />
        <PageHero
          title="Resource Not Found"
          subtitle="The technical article or guide you requested is unavailable or has been moved."
          breadcrumbLabel="Resources"
          backgroundImage={BRAND_ASSETS.labResearch}
        />
        <section className="py-16 bg-[#F4F7F9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4 shadow-sm">
              <h2 className="font-display font-bold text-xl text-[#062B45]">
                Technical Resource Unavailable
              </h2>
              <p className="text-sm text-slate-600">
                Browse our complete library of technical articles, application guides, and FAQs.
              </p>
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm hover:bg-[#078F9C] hover:text-white transition-brand"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Technical Resources</span>
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Technical Resources | Crystal Zymes Industrial Biotechnology"
        description="Access Crystal Zymes product data sheets, application guides, technical articles, and FAQs on enzymes and microbial cultures."
        path="/resources"
      />

      <PageHero
        title="Technical Resources"
        subtitle="Application guides, product information and industry insights to support your production needs."
        breadcrumbLabel="Resources"
        backgroundImage={BRAND_ASSETS.labResearch}
      />

      {/* Search and Category Filters */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search technical articles, guides, or FAQs..."
                aria-label="Search technical resources"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-base md:text-sm text-[#172B3A] focus:outline-none focus:border-[#00BFC1]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Resource categories">
              {RESOURCE_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-brand whitespace-nowrap ${
                      active
                        ? 'bg-[#062B45] text-white shadow-sm'
                        : 'bg-[#F4F7F9] text-[#172B3A] hover:bg-[#EAF6F8] hover:text-[#078F9C]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="py-14 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredResources.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <h2 className="font-display font-bold text-xl text-[#062B45]">
                No matching resources found
              </h2>
              <p className="text-sm text-slate-600">
                Try adjusting your search keywords or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="px-4 py-2 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((item) => {
                const Icon = getTypeIcon(item.type);
                return (
                  <StaggerItem key={item.id} className="flex">
                    <article className="w-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-[#062B45]/10 hover:-translate-y-1 hover:border-[#00BFC1] transition-brand">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                          <Icon className="w-4 h-4 text-[#078F9C]" aria-hidden="true" />
                          <span className="font-semibold text-[#078F9C]">{item.type}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{item.readingTime}</span>
                        </div>

                        <h2 className="font-display font-bold text-lg text-[#062B45] leading-snug">
                          {item.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <Link
                          to={`/resources/${item.slug}`}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#062B45] hover:text-[#078F9C] transition-brand"
                        >
                          <span>Read More</span>
                          <ArrowRight
                            className="w-4 h-4 text-[#00BFC1] transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>

                        {item.pdfUrl && (
                          <a
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download={item.pdfFileName || undefined}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#078F9C] hover:text-[#062B45] transition-brand"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>PDF</span>
                          </a>
                        )}
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  );
};
