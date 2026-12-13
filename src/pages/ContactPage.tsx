import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X
} from 'lucide-react';
import { BRAND_ASSETS, DEFAULT_NOTIFICATION_DESTINATION } from '../data/seedContent';
import { useData } from '../context/DataContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  ENQUIRY_EMAIL_REGEX,
  ENQUIRY_PHONE_REGEX,
  EnquiryIndustry,
  EnquiryProductInterest,
  FIELD_LIMITS,
  NotificationStatus
} from '../types/crystalZymes';
import { PageHero } from '../components/Layout';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

const INDUSTRIES_OPTIONS: EnquiryIndustry[] = [
  'Dairy & Fermented Foods',
  'Brewing & Beverage',
  'Food Processing & Bakery',
  'Detergent & Cleaning',
  'Animal Feed & Nutrition',
  'Other'
];

const PRODUCT_OPTIONS: EnquiryProductInterest[] = [
  'Microbial Cultures',
  'Dairy Enzymes',
  'Food Processing Enzymes',
  'Brewing Enzymes',
  'Detergent Enzymes',
  'Animal Feed Enzymes',
  'Other',
  'Not Sure Yet'
];

type FormFieldKey =
  | 'fullName'
  | 'companyName'
  | 'businessEmail'
  | 'phoneNumber'
  | 'country'
  | 'industry'
  | 'productInterest'
  | 'subject'
  | 'message';

export const ContactPage: React.FC = () => {
  const { siteSettings } = useData();
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const formRef = useRef<HTMLFormElement | null>(null);
  const dialogCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const mountedAtRef = useRef<number>(Date.now());

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [industry, setIndustry] = useState<string>('');
  const [productInterest, setProductInterest] = useState<string>('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormFieldKey, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const indParam = params.get('industry');
    const prodParam = params.get('product');
    if (indParam && INDUSTRIES_OPTIONS.includes(indParam as EnquiryIndustry)) {
      setIndustry(indParam);
    }
    if (prodParam && PRODUCT_OPTIONS.includes(prodParam as EnquiryProductInterest)) {
      setProductInterest(prodParam);
    }
  }, [location.search]);

  useEffect(() => {
    if (!submissionSuccess) return;
    dialogCloseBtnRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSubmissionSuccess(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submissionSuccess]);

  const telHref = `tel:+234${siteSettings.telephone.replace(/^0/, '').replace(/[^0-9]/g, '')}`;
  const whatsappHref = `${siteSettings.whatsappUrl}?text=${encodeURIComponent(
    'Hello Crystal Zymes, I would like to make an enquiry about your products and solutions.'
  )}`;

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const firstInput = formRef.current?.querySelector('input');
    firstInput?.focus();
  };

  const clearFieldError = (key: FormFieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateFields = (): Partial<Record<FormFieldKey, string>> => {
    const errors: Partial<Record<FormFieldKey, string>> = {};

    if (!fullName.trim()) {
      errors.fullName = 'This is required';
    } else if (fullName.trim().length < FIELD_LIMITS.fullName.min) {
      errors.fullName = `Please enter at least ${FIELD_LIMITS.fullName.min} characters`;
    }

    if (!companyName.trim()) {
      errors.companyName = 'This is required';
    } else if (companyName.trim().length < FIELD_LIMITS.companyName.min) {
      errors.companyName = `Please enter at least ${FIELD_LIMITS.companyName.min} characters`;
    }

    if (!businessEmail.trim()) {
      errors.businessEmail = 'This is required';
    } else if (!ENQUIRY_EMAIL_REGEX.test(businessEmail.trim())) {
      errors.businessEmail = 'Please enter a valid business email address';
    }

    if (!phoneNumber.trim()) {
      errors.phoneNumber = 'This is required';
    } else if (
      phoneNumber.trim().length < FIELD_LIMITS.phoneNumber.min ||
      !ENQUIRY_PHONE_REGEX.test(phoneNumber.trim())
    ) {
      errors.phoneNumber = 'Please enter a valid phone number';
    }

    if (!country.trim()) {
      errors.country = 'This is required';
    } else if (country.trim().length < FIELD_LIMITS.country.min) {
      errors.country = `Please enter at least ${FIELD_LIMITS.country.min} characters`;
    }

    if (!industry) {
      errors.industry = 'This is required';
    }

    if (!productInterest) {
      errors.productInterest = 'This is required';
    }

    if (!subject.trim()) {
      errors.subject = 'This is required';
    } else if (subject.trim().length < FIELD_LIMITS.subject.min) {
      errors.subject = `Subject must be at least ${FIELD_LIMITS.subject.min} characters`;
    }

    if (!message.trim()) {
      errors.message = 'This is required';
    } else if (message.trim().length < FIELD_LIMITS.message.min) {
      errors.message = `Enquiry message must be at least ${FIELD_LIMITS.message.min} characters`;
    }

    return errors;
  };

  const sendViaBrowserFormSubmit = async (payload: {
    referenceId: string;
    fullName: string;
    companyName: string;
    businessEmail: string;
    phoneNumber: string;
    country: string;
    industry: string;
    productInterest: string;
    subject: string;
    message: string;
  }): Promise<boolean> => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 25000);
    try {
      const formData = new FormData();
      formData.append('_subject', `[Crystal Zymes Enquiry] ${payload.subject}`);
      formData.append('_replyto', payload.businessEmail);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('Reference', payload.referenceId);
      formData.append('FullName', payload.fullName);
      formData.append('Company', payload.companyName);
      formData.append('BusinessEmail', payload.businessEmail);
      formData.append('PhoneNumber', payload.phoneNumber);
      formData.append('Country', payload.country);
      formData.append('Industry', payload.industry);
      formData.append('ProductInterest', payload.productInterest);
      formData.append('Subject', payload.subject);
      formData.append('Message', payload.message);

      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(DEFAULT_NOTIFICATION_DESTINATION)}`,
        {
          method: 'POST',
          signal: controller.signal,
          headers: {
            Accept: 'application/json'
          },
          body: formData
        }
      );

      if (!response.ok) return false;
      const data = (await response.json()) as { success?: string | boolean };
      return data.success === true || data.success === 'true';
    } catch {
      return false;
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmissionSuccess(false);

    if (honeypot.trim().length > 0) {
      setErrorMessage('Submission blocked by spam verification.');
      return;
    }
    if (Date.now() - mountedAtRef.current < 250) {
      setErrorMessage('Please review your enquiry details before submitting.');
      return;
    }

    const errors = validateFields();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setErrorMessage('Please complete all required fields highlighted below before submitting.');
      const firstKey = Object.keys(errors)[0] as FormFieldKey;
      const firstEl = document.getElementById(firstKey);
      firstEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstEl?.focus();
      return;
    }

    setSubmitting(true);
    const referenceId = `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const payload = {
      referenceId,
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      businessEmail: businessEmail.trim(),
      phoneNumber: phoneNumber.trim(),
      country: country.trim(),
      industry,
      productInterest,
      subject: subject.trim(),
      message: message.trim()
    };

    try {
      // 1. Check fast local relay (returns immediately when no server webhook/SMTP is set)
      const checkServerNotify = async (): Promise<boolean> => {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 3000);
        try {
          const notifyRes = await fetch('/api/enquiry-notify', {
            method: 'POST',
            signal: controller.signal,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...payload,
              website: honeypot.trim(),
              publicEmailHint: siteSettings.publicEmail || ''
            })
          });
          if (!notifyRes.ok) return false;
          const data = (await notifyRes.json()) as {
            notified?: boolean;
            notificationStatus?: NotificationStatus;
          };
          return Boolean(data.notified && data.notificationStatus === 'sent');
        } catch {
          return false;
        } finally {
          window.clearTimeout(timer);
        }
      };

      // 2. Persist enquiry document securely in Firestore
      const persistEnquiry = async (notificationStatus: NotificationStatus): Promise<void> => {
        try {
          await setDoc(doc(db, 'enquiries', referenceId), {
            fullName: payload.fullName.slice(0, FIELD_LIMITS.fullName.max),
            companyName: payload.companyName.slice(0, FIELD_LIMITS.companyName.max),
            businessEmail: payload.businessEmail.slice(0, FIELD_LIMITS.businessEmail.max),
            phoneNumber: payload.phoneNumber.slice(0, FIELD_LIMITS.phoneNumber.max),
            country: payload.country.slice(0, FIELD_LIMITS.country.max),
            industry: payload.industry as EnquiryIndustry,
            productInterest: payload.productInterest as EnquiryProductInterest,
            subject: payload.subject.slice(0, FIELD_LIMITS.subject.max),
            message: payload.message.slice(0, FIELD_LIMITS.message.max),
            status: 'new',
            notificationStatus,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `enquiries/${referenceId}`);
        }
      };

      const serverHandled = await checkServerNotify();
      let emailDelivered = serverHandled;

      // 3. If no server webhook/SMTP handled it, send reliably via FormData (avoids CORS preflight delay)
      if (!serverHandled) {
        emailDelivered = await sendViaBrowserFormSubmit(payload);
      }

      let savedToFirestore = true;
      try {
        await persistEnquiry(emailDelivered ? 'sent' : 'failed');
      } catch {
        savedToFirestore = false;
      }

      if (!emailDelivered && !savedToFirestore) {
        setErrorMessage(
          'We could not complete your submission right now. Please verify your details or contact us directly via telephone or WhatsApp.'
        );
        return;
      }

      if (!emailDelivered) {
        setErrorMessage(
          'Your enquiry was saved, but our email relay could not confirm delivery right now. Please try again or reach us directly via telephone or WhatsApp.'
        );
        return;
      }

      setSubmissionSuccess(true);

      setFullName('');
      setCompanyName('');
      setBusinessEmail('');
      setPhoneNumber('');
      setIndustry('');
      setProductInterest('');
      setSubject('');
      setMessage('');
      setFieldErrors({});
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? 'We could not complete your submission. Please verify your details or contact us directly via telephone or WhatsApp.'
          : 'Unexpected submission error.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderFieldError = (key: FormFieldKey) =>
    fieldErrors[key] ? (
      <p
        role="alert"
        className="mb-1.5 inline-flex items-center gap-1 text-xs font-semibold text-rose-600"
      >
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{fieldErrors[key]}</span>
      </p>
    ) : null;

  const inputClass = (key: FormFieldKey) =>
    `w-full px-3.5 py-2.5 rounded-lg border text-base md:text-sm transition-brand focus:outline-none ${
      fieldErrors[key]
        ? 'border-rose-500 bg-rose-50/30 ring-2 ring-rose-500/15 focus:border-rose-600'
        : 'border-slate-300 bg-white focus:border-[#00BFC1] focus:ring-2 focus:ring-[#00BFC1]/15'
    }`;

  return (
    <>
      <SeoHead
        title="Contact Us | Crystal Zymes Industrial Biotechnology Nigeria"
        description="Contact Crystal Zymes on 09015561889 or WhatsApp, or submit a B2B product and quotation enquiry."
        path="/contact"
      />

      <PageHero
        title="Contact Crystal Zymes"
        subtitle="Let's discuss your product requirements, technical questions and manufacturing needs."
        breadcrumbLabel="Contact Us"
        backgroundImage={BRAND_ASSETS.contactConsultation}
      />

      <section className="py-12 sm:py-14 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Contact Information Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#062B45]">
                    Get in Touch
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Have a technical question, need product specifications or want a commercial quotation? Reach our team directly.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-500">Telephone</div>
                      <a
                        href={telHref}
                        className="text-base font-bold text-[#062B45] hover:text-[#078F9C] tabular-nums break-words"
                      >
                        {siteSettings.telephone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-500">WhatsApp</div>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#062B45] hover:text-[#078F9C] tabular-nums break-words"
                      >
                        {siteSettings.whatsappNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF6F8] text-[#078F9C] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-500">Business Email</div>
                      {siteSettings.publicEmail ? (
                        <a
                          href={`mailto:${siteSettings.publicEmail}`}
                          className="text-base font-semibold text-[#062B45] hover:text-[#078F9C] break-all"
                        >
                          {siteSettings.publicEmail}
                        </a>
                      ) : (
                        <p className="text-sm text-slate-600">
                          Business email address to be added.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Direct Contact Buttons */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#062B45] text-white font-semibold text-sm hover:bg-[#083B5C] hover:-translate-y-0.5 transition-brand"
                  >
                    <Phone className="w-4 h-4 text-[#00BFC1]" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-sm hover:bg-[#078F9C] hover:text-white hover:-translate-y-0.5 transition-brand"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="sm:col-span-2 lg:col-span-1 xl:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 text-[#062B45] font-semibold text-sm hover:border-[#00BFC1] transition-brand"
                  >
                    <Send className="w-4 h-4 text-[#078F9C]" aria-hidden="true" />
                    <span>Send an Enquiry</span>
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Right Business Enquiry Form Column */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-5 shadow-sm"
              >
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#062B45]">
                    Send an Enquiry
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    All fields marked with * are required for B2B quotation and technical support.
                  </p>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Honeypot anti-spam trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Leave this field empty</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-[#062B45] mb-1">
                      Full Name *
                    </label>
                    {renderFieldError('fullName')}
                    <input
                      id="fullName"
                      type="text"
                      required
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      maxLength={FIELD_LIMITS.fullName.max}
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearFieldError('fullName');
                      }}
                      placeholder="Your full name"
                      className={inputClass('fullName')}
                    />
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-xs font-semibold text-[#062B45] mb-1">
                      Company Name *
                    </label>
                    {renderFieldError('companyName')}
                    <input
                      id="companyName"
                      type="text"
                      required
                      aria-invalid={Boolean(fieldErrors.companyName)}
                      maxLength={FIELD_LIMITS.companyName.max}
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        clearFieldError('companyName');
                      }}
                      placeholder="Manufacturing company name"
                      className={inputClass('companyName')}
                    />
                  </div>

                  <div>
                    <label htmlFor="businessEmail" className="block text-xs font-semibold text-[#062B45] mb-1">
                      Business Email *
                    </label>
                    {renderFieldError('businessEmail')}
                    <input
                      id="businessEmail"
                      type="email"
                      required
                      aria-invalid={Boolean(fieldErrors.businessEmail)}
                      maxLength={FIELD_LIMITS.businessEmail.max}
                      value={businessEmail}
                      onChange={(e) => {
                        setBusinessEmail(e.target.value);
                        clearFieldError('businessEmail');
                      }}
                      placeholder="name@company.com"
                      className={inputClass('businessEmail')}
                    />
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="block text-xs font-semibold text-[#062B45] mb-1">
                      Phone Number *
                    </label>
                    {renderFieldError('phoneNumber')}
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      aria-invalid={Boolean(fieldErrors.phoneNumber)}
                      maxLength={FIELD_LIMITS.phoneNumber.max}
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        clearFieldError('phoneNumber');
                      }}
                      placeholder="e.g. 09015561889"
                      className={inputClass('phoneNumber')}
                    />
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-xs font-semibold text-[#062B45] mb-1">
                      Country *
                    </label>
                    {renderFieldError('country')}
                    <input
                      id="country"
                      type="text"
                      required
                      aria-invalid={Boolean(fieldErrors.country)}
                      maxLength={FIELD_LIMITS.country.max}
                      value={country}
                      onChange={(e) => {
                        setCountry(e.target.value);
                        clearFieldError('country');
                      }}
                      placeholder="Nigeria"
                      className={inputClass('country')}
                    />
                  </div>

                  <div>
                    <label htmlFor="industry" className="block text-xs font-semibold text-[#062B45] mb-1">
                      Industry *
                    </label>
                    {renderFieldError('industry')}
                    <select
                      id="industry"
                      required
                      aria-invalid={Boolean(fieldErrors.industry)}
                      value={industry}
                      onChange={(e) => {
                        setIndustry(e.target.value);
                        clearFieldError('industry');
                      }}
                      className={inputClass('industry')}
                    >
                      <option value="">Select industry...</option>
                      {INDUSTRIES_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="productInterest" className="block text-xs font-semibold text-[#062B45] mb-1">
                    Product or Solution of Interest *
                  </label>
                  {renderFieldError('productInterest')}
                  <select
                    id="productInterest"
                    required
                    aria-invalid={Boolean(fieldErrors.productInterest)}
                    value={productInterest}
                    onChange={(e) => {
                      setProductInterest(e.target.value);
                      clearFieldError('productInterest');
                    }}
                    className={inputClass('productInterest')}
                  >
                    <option value="">Select product or solution...</option>
                    {PRODUCT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-[#062B45] mb-1">
                    Subject *
                  </label>
                  {renderFieldError('subject')}
                  <input
                    id="subject"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.subject)}
                    maxLength={FIELD_LIMITS.subject.max}
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      clearFieldError('subject');
                    }}
                    placeholder="e.g. Quotation request for yoghurt starter cultures"
                    className={inputClass('subject')}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-[#062B45] mb-1">
                    Enquiry Message *
                  </label>
                  {renderFieldError('message')}
                  <textarea
                    id="message"
                    required
                    rows={5}
                    aria-invalid={Boolean(fieldErrors.message)}
                    maxLength={FIELD_LIMITS.message.max}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError('message');
                    }}
                    placeholder="Share your manufacturing application, required volume, or technical questions..."
                    className={inputClass('message')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-bold text-sm hover:bg-[#078F9C] hover:text-white hover:-translate-y-0.5 shadow-sm transition-brand disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Enquiry Received Confirmation Dialog Box */}
      <AnimatePresence>
        {submissionSuccess && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSubmissionSuccess(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#062B45]/65 backdrop-blur-xs p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-received-dialog-title"
              aria-describedby="enquiry-received-dialog-desc"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#062B45] via-[#078F9C] to-[#00BFC1]" />

              <button
                ref={dialogCloseBtnRef}
                type="button"
                onClick={() => setSubmissionSuccess(false)}
                aria-label="Close confirmation dialog"
                className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-[#062B45] transition-brand focus-visible:outline-2 focus-visible:outline-[#00BFC1]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="p-6 sm:p-8 text-center space-y-5">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#EAF6F8] border border-[#00BFC1]/40 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#078F9C]" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h2
                    id="enquiry-received-dialog-title"
                    className="font-display font-extrabold text-2xl text-[#062B45]"
                  >
                    Enquiry Received
                  </h2>
                  <p
                    id="enquiry-received-dialog-desc"
                    className="text-base font-medium text-[#172B3A] leading-relaxed"
                  >
                    Your enquiry has been received and we will get back to you as soon as we can.
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setSubmissionSuccess(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-lg bg-[#00BFC1] text-[#062B45] font-bold text-sm hover:bg-[#078F9C] hover:text-white transition-brand"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
