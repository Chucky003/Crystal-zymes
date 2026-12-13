import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  FlaskConical,
  Handshake,
  ShieldCheck,
  Truck,
  Wrench
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';
import { useData } from '../context/DataContext';
import {
  HeroEntrance,
  Reveal,
  StaggerGrid,
  StaggerItem
} from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { VisualAsset } from '../components/VisualAsset';

export const HomePage: React.FC = () => {
  const { siteSettings, industries, products } = useData();
  const publishedProducts = products.filter((p) => p.isPublished).slice(0, 6);

  return (
    <>
      <SeoHead
        title="Crystal Zymes | Industrial Biotechnology & Enzyme Solutions Nigeria"
        description="Crystal Zymes is an industrial biotechnology solutions supplier in Nigeria providing specialised enzymes, microbial cultures, and technical support for manufacturers."
        path="/"
      />

      {/* 1. Dynamic Split Hero Section with Diagonal Teal Geometry */}
      <section className="relative bg-gradient-to-br from-[#062B45] via-[#083B5C] to-[#07667B] text-white overflow-hidden">
        {/* Diagonal Architectural Light Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(118deg, transparent 42%, rgba(0,191,193,0.38) 65%, transparent 82%)'
          }}
        />
        {/* Decorative Bottom-Right Curved Accent matching Reference */}
        <svg
          className="pointer-events-none hidden lg:block absolute bottom-0 right-0 w-96 h-48 text-[#00BFC1]/20"
          viewBox="0 0 400 200"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M400 200 L0 200 C120 180 260 110 400 0 Z" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-10 pb-14 lg:py-0">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center lg:py-20 z-10">
              <HeroEntrance delay={0.02}>
                <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#00BFC1] mb-3.5">
                  Industrial Biotechnology Solutions
                </p>
              </HeroEntrance>
              <HeroEntrance delay={0.08}>
                <h1 className="font-display font-extrabold text-[28px] sm:text-4xl lg:text-[46px] xl:text-[54px] leading-[1.12] tracking-tight text-white">
                  Advancing Industries Through{' '}
                  <span className="text-[#00BFC1]">Science &amp; Innovation.</span>
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={0.14}>
                <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
                  Providing specialised enzymes, microbial cultures and technical solutions for food, beverage and industrial manufacturers.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={0.2}>
                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    to="/industries"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-bold text-sm sm:text-base hover:bg-white hover:-translate-y-0.5 shadow-lg shadow-[#00BFC1]/20 transition-brand whitespace-nowrap"
                  >
                    <span>Explore Our Solutions</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/55 text-white font-semibold text-sm sm:text-base hover:bg-white/15 hover:border-white transition-brand whitespace-nowrap"
                  >
                    <span>Request a Quotation</span>
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Right Scientist Visual Column */}
            <div className="lg:col-span-6 relative flex items-end lg:min-h-[520px]">
              <HeroEntrance delay={0.1} className="w-full h-full flex items-end">
                <div className="w-full h-64 sm:h-80 md:h-96 lg:h-full rounded-xl lg:rounded-none overflow-hidden relative shadow-2xl lg:shadow-none ring-1 ring-white/15 lg:ring-0">
                  <img
                    src={BRAND_ASSETS.heroScientist}
                    alt="Female biotechnology laboratory scientist holding a petri dish in a modern laboratory"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#083B5C] via-[#083B5C]/55 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </HeroEntrance>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Elevated 4-Column Trust Strip */}
      <section className="relative z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            <StaggerItem>
              <div className="flex items-start gap-3.5 p-2 rounded-lg hover:bg-[#EAF6F8]/60 transition-brand">
                <div className="w-11 h-11 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                  <FlaskConical className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-sm text-[#062B45]">
                    Quality Products
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Sourced from trusted manufacturers
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex items-start gap-3.5 p-2 rounded-lg hover:bg-[#EAF6F8]/60 transition-brand">
                <div className="w-11 h-11 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-sm text-[#062B45]">
                    Technical Support
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Application guidance and troubleshooting
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex items-start gap-3.5 p-2 rounded-lg hover:bg-[#EAF6F8]/60 transition-brand">
                <div className="w-11 h-11 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-sm text-[#062B45]">
                    Reliable Supply
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Consistent and timely delivery
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex items-start gap-3.5 p-2 rounded-lg hover:bg-[#EAF6F8]/60 transition-brand">
                <div className="w-11 h-11 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                  <Handshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-sm text-[#062B45]">
                    Industry Partnership
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Solutions tailored to your production needs
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-md">
                <img
                  src={BRAND_ASSETS.labResearch}
                  alt="Biotechnology laboratory scientist inspecting blue reagent samples"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#078F9C]">
                Who We Are
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#062B45] leading-tight">
                Driving Industrial Progress Through Biotechnology
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {siteSettings.introDescription}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#062B45] text-white font-semibold text-sm hover:bg-[#083B5C] hover:-translate-y-0.5 shadow-sm transition-brand"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#00BFC1] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Industries & Solutions (5 Cards with Real Photography) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
                Industries &amp; Solutions
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Application-focused solutions for key manufacturing industries.
              </p>
            </div>
            <Link
              to="/industries"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#078F9C] hover:text-[#062B45] transition-brand whitespace-nowrap"
            >
              <span>View All Industries</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
            {industries.map((industry) => (
              <StaggerItem key={industry.id} className="flex">
                <Link
                  to={`/industries#${industry.slug}`}
                  className="group w-full flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#062B45]/10 hover:-translate-y-1 hover:border-[#00BFC1] transition-brand"
                >
                  <VisualAsset
                    imageUrl={industry.imageUrl}
                    visualKey={industry.visualKey}
                    alt={industry.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-base text-[#062B45] group-hover:text-[#078F9C] transition-brand">
                        {industry.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {industry.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#00BFC1]/50 text-[#078F9C] group-hover:bg-[#00BFC1] group-hover:text-[#062B45] transition-brand">
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Why Choose Crystal Zymes? */}
      <section className="py-16 lg:py-20 bg-[#EAF6F8]/65 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
              Why Choose Crystal Zymes?
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Dependable B2B biotechnology supply paired with practical application support.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'Technical Expertise',
                text: 'Application-focused guidance to help manufacturers select suitable enzymes and cultures.'
              },
              {
                icon: ShieldCheck,
                title: 'Quality Assurance',
                text: 'Quality-conscious sourcing from trusted manufacturers with appropriate documentation.'
              },
              {
                icon: Truck,
                title: 'Reliable Supply',
                text: 'Consistent supply coordination and responsive delivery scheduling for production continuity.'
              },
              {
                icon: Handshake,
                title: 'Customer Partnership',
                text: 'Collaborative B2B support built around your specific operational and formulation needs.'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#00BFC1]/70 transition-brand">
                    <div className="w-11 h-11 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-base text-[#062B45]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Featured Product Categories (All 6 Real Photographic Cards) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
                Featured Product Categories
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Key enzyme and microbial solutions for industrial applications.
              </p>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#078F9C] hover:text-[#062B45] transition-brand whitespace-nowrap"
            >
              <span>View All Products</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedProducts.map((product) => (
              <StaggerItem key={product.id} className="flex">
                <Link
                  to={`/products#${product.categorySlug}`}
                  className="group w-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#062B45]/10 hover:-translate-y-1 hover:border-[#00BFC1] transition-brand flex flex-col"
                >
                  <VisualAsset
                    imageUrl={product.imageUrl}
                    visualKey={product.visualKey}
                    alt={product.name}
                    aspectClass="aspect-[16/10]"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#062B45] group-hover:text-[#078F9C] transition-brand">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-semibold text-[#078F9C]">
                      <span>Explore Category</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Technical Support Section */}
      <section className="py-16 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#078F9C]">
                Application Guidance
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#062B45] leading-tight">
                More Than Products. Practical Technical Support.
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                We understand that every manufacturing process has unique requirements. Our approach combines suitable product solutions with application-focused guidance to help businesses identify products that meet their production needs.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/resources"
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm hover:bg-[#078F9C] hover:text-white hover:-translate-y-0.5 shadow-sm transition-brand"
                >
                  <span>Browse Technical Resources</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white text-[#062B45] font-semibold text-sm hover:border-[#00BFC1] transition-brand"
                >
                  <span>Speak With Our Team</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-md">
                <img
                  src={BRAND_ASSETS.heroScientist}
                  alt="Scientist examining culture colonies inside biotechnology laboratory"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Bottom CTA Banner */}
      <section className="relative bg-[#062B45] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_ASSETS.bioreactorFacility}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#062B45] via-[#062B45]/90 to-[#078F9C]/75"
            aria-hidden="true"
          />
        </div>
        <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white">
              Let&apos;s Discuss Your Manufacturing Needs.
            </h2>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">
              Get expert support and discuss the right enzyme, microbial culture or ingredient solution for your application.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-bold text-base hover:bg-white hover:-translate-y-0.5 shadow-lg transition-brand whitespace-nowrap shrink-0"
          >
            <span>Contact Our Team</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </section>
    </>
  );
};
