import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  FlaskConical,
  Handshake,
  Layers,
  Microscope,
  ShieldCheck,
  Target,
  Wrench
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';
import { useData } from '../context/DataContext';
import { PageHero } from '../components/Layout';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const { siteSettings } = useData();

  const whatWeDo = [
    {
      title: 'Enzyme Solutions',
      description:
        'Specialised industrial enzymes selected for dairy, brewing, food processing, baking, detergent, and animal feed applications.',
      icon: FlaskConical
    },
    {
      title: 'Microbial Cultures',
      description:
        'Starter and probiotic microbial cultures supporting consistent fermentation in yoghurt, fermented milk, and cheese production.',
      icon: Microscope
    },
    {
      title: 'Industrial Ingredients',
      description:
        'Functional biotechnology-based ingredients sourced from reputable manufacturing partners for commercial production lines.',
      icon: Layers
    },
    {
      title: 'Technical Support',
      description:
        'Practical, application-focused product guidance to help businesses identify solutions suited to their process conditions.',
      icon: Wrench
    }
  ];

  const coreValues = [
    {
      title: 'Science',
      description:
        'We ground our product recommendations in verified technical data and sound biotechnology principles.',
      icon: Microscope
    },
    {
      title: 'Quality',
      description:
        'We prioritise reliable sourcing from trusted manufacturers and clear product documentation.',
      icon: ShieldCheck
    },
    {
      title: 'Innovation',
      description:
        'We help manufacturers adopt modern enzymatic and microbial solutions that support process efficiency.',
      icon: Compass
    },
    {
      title: 'Partnership',
      description:
        'We build long-term B2B relationships centred on responsiveness, supply reliability, and shared success.',
      icon: Handshake
    }
  ];

  const valueProps = [
    'Product-focused solutions aligned with commercial manufacturing requirements',
    'Technical and application guidance for enzyme and culture selection',
    'Quality-conscious sourcing from reputable international ingredient manufacturers',
    'Reliable supply coordination for uninterrupted production schedules',
    'Customer-focused service with responsive direct communication'
  ];

  return (
    <>
      <SeoHead
        title="About Us | Crystal Zymes Industrial Biotechnology Nigeria"
        description="Learn about Crystal Zymes, an industrial biotechnology solutions company supplying specialised enzymes, microbial cultures, and technical support in Nigeria."
        path="/about"
      />

      <PageHero
        title="About Crystal Zymes"
        subtitle="Science-driven solutions for modern manufacturing."
        breadcrumbLabel="About Us"
        backgroundImage={BRAND_ASSETS.labResearch}
      />

      {/* Who We Are */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
              <div className="group rounded-xl overflow-hidden border border-slate-200 shadow-md">
                <img
                  src={BRAND_ASSETS.labResearch}
                  alt="Biotechnology laboratory scientist analysing samples"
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
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
                Industrial Biotechnology Solutions Partner
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Crystal Zymes is an industrial biotechnology solutions company providing specialised enzymes, microbial cultures and industrial ingredients to manufacturers.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                We support businesses across food processing, dairy, brewing, beverage and other industrial sectors through suitable product solutions, quality-conscious sourcing and technical assistance.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
              What We Do
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Focused B2B product supply and application-oriented technical support.
            </p>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whatWeDo.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#00BFC1]/70 transition-brand flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#062B45]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
              Our Mission &amp; Vision
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <div className="h-full bg-[#EAF6F8] border border-[#00BFC1]/30 rounded-xl p-8 hover:shadow-md transition-brand">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-white text-[#078F9C] flex items-center justify-center border border-[#00BFC1]/30 shadow-sm">
                    <Target className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#062B45]">
                    Our Mission
                  </h3>
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  {siteSettings.mission}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-[#EAF6F8] border border-[#00BFC1]/30 rounded-xl p-8 hover:shadow-md transition-brand">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-white text-[#078F9C] flex items-center justify-center border border-[#00BFC1]/30 shadow-sm">
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#062B45]">
                    Our Vision
                  </h3>
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  {siteSettings.vision}
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
              Our Core Values
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={val.title}>
                  <div className="h-full bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-brand">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#062B45]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Our Value Proposition */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#062B45]">
                Our Value Proposition
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Every engagement is structured around practical reliability and technical clarity for industrial buyers.
              </p>
              <ul className="space-y-3.5 pt-2">
                {valueProps.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#00BFC1] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="bg-gradient-to-br from-[#062B45] to-[#083B5C] text-white rounded-xl p-8 sm:p-10 space-y-5 shadow-lg">
                <h3 className="font-display font-bold text-2xl text-white">
                  Partner With Crystal Zymes
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Looking for a dependable industrial enzyme or microbial culture supplier in Nigeria? Connect with our team to discuss your formulation and supply needs.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-bold text-sm hover:bg-white hover:-translate-y-0.5 transition-brand"
                  >
                    <span>Contact Crystal Zymes</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
