import React from 'react';
import { PageHero } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Crystal Zymes"
        description="Privacy Policy governing business enquiry submissions and website usage at Crystal Zymes."
        path="/privacy-policy"
      />
      <PageHero
        title="Privacy Policy"
        subtitle="How Crystal Zymes collects, stores, and protects business enquiry information."
        breadcrumbLabel="Privacy Policy"
      />
      <section className="py-14 bg-[#F4F7F9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
            <h2 className="font-display font-bold text-xl text-[#062B45]">
              1. Business Information Collected
            </h2>
            <p>
              When you submit a quotation or technical support enquiry through our website, Crystal Zymes collects the business contact details you provide—including your name, company name, business email address, telephone number, country, industry sector, and enquiry message.
            </p>
            <h2 className="font-display font-bold text-xl text-[#062B45]">
              2. Purpose of Processing
            </h2>
            <p>
              We process submitted enquiry details exclusively to respond to B2B product requests, coordinate technical support, prepare commercial quotations, and maintain customer communication records.
            </p>
            <h2 className="font-display font-bold text-xl text-[#062B45]">
              3. Data Security &amp; Access Control
            </h2>
            <p>
              Submitted enquiries are stored securely with strict access controls limiting visibility solely to authorised Crystal Zymes administrators. We do not sell or distribute customer contact information to unrelated third parties.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export const TermsOfUsePage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Terms of Use | Crystal Zymes"
        description="Terms of Use for the Crystal Zymes corporate B2B website and technical resources."
        path="/terms-of-use"
      />
      <PageHero
        title="Terms of Use"
        subtitle="Terms governing access to Crystal Zymes product information and technical resources."
        breadcrumbLabel="Terms of Use"
      />
      <section className="py-14 bg-[#F4F7F9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
            <h2 className="font-display font-bold text-xl text-[#062B45]">
              1. B2B Information Only
            </h2>
            <p>
              This website provides corporate and technical overview information for industrial manufacturers. Crystal Zymes operates on a business-to-business supply and quotation basis rather than direct consumer e-commerce.
            </p>
            <h2 className="font-display font-bold text-xl text-[#062B45]">
              2. Technical Verification
            </h2>
            <p>
              Final product suitability, dosage, handling, and storage specifications depend on each customer&apos;s production environment and must be confirmed against official product data sheets supplied by Crystal Zymes prior to commercial use.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
