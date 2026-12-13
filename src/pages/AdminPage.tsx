import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  FileUp,
  Inbox,
  LogOut,
  Plus,
  Save,
  Settings,
  Trash2
} from 'lucide-react';
import { useData } from '../context/DataContext';
import {
  EnquiryStatus,
  IndustrySection,
  ProductCategorySlug,
  ProductItem,
  ResourceItem,
  ResourceType,
  SiteSettings
} from '../types/crystalZymes';
import { SeoHead } from '../components/SeoHead';

type AdminTab = 'enquiries' | 'products' | 'industries' | 'resources' | 'settings';

export const AdminPage: React.FC = () => {
  const {
    user,
    authReady,
    isAdmin,
    siteSettings,
    adminConfig,
    industries,
    products,
    resources,
    enquiries,
    loadingAdmin,
    signInWithGoogle,
    signOut,
    saveSiteSettings,
    saveAdminConfig,
    saveProduct,
    deleteProduct,
    saveIndustry,
    saveResource,
    deleteResource,
    updateEnquiryStatus,
    deleteEnquiry,
    seedInitialDatabase
  } = useData();

  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [errorToast, setErrorToast] = useState<string | null>(null);

  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);
  const [notifEmail, setNotifEmail] = useState(adminConfig.destinationEmail);
  const [notifEnabled, setNotifEnabled] = useState(adminConfig.emailEnabled);

  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [productAppsText, setProductAppsText] = useState('');
  const [editingIndustry, setEditingIndustry] = useState<IndustrySection | null>(null);
  const [industryAppsText, setIndustryAppsText] = useState('');
  const [industryCatsText, setIndustryCatsText] = useState('');
  const [editingResource, setEditingResource] = useState<ResourceItem | null>(null);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    setNotifEmail(adminConfig.destinationEmail);
    setNotifEnabled(adminConfig.emailEnabled);
  }, [adminConfig]);

  const notifyOk = (msg: string) => {
    setErrorToast(null);
    setStatusToast(msg);
  };

  const notifyErr = (err: unknown) => {
    setStatusToast(null);
    setErrorToast(err instanceof Error ? err.message : 'Operation failed.');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveSiteSettings(settingsForm);
      await saveAdminConfig({
        destinationEmail: notifEmail,
        emailEnabled: notifEnabled
      });
      notifyOk('Company settings and notification configuration saved.');
    } catch (err) {
      notifyErr(err);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      const parsedApps = productAppsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveProduct({ ...editingProduct, applications: parsedApps });
      setEditingProduct(null);
      notifyOk('Product saved to catalogue.');
    } catch (err) {
      notifyErr(err);
    }
  };

  const handleSaveIndustry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingIndustry) return;
    try {
      const parsedApps = industryAppsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const parsedCats = industryCatsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveIndustry({
        ...editingIndustry,
        applications: parsedApps,
        relatedCategories: parsedCats
      });
      setEditingIndustry(null);
      notifyOk('Industry section updated.');
    } catch (err) {
      notifyErr(err);
    }
  };

  const handleSaveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResource) return;
    try {
      await saveResource(editingResource);
      setEditingResource(null);
      notifyOk('Resource published and saved.');
    } catch (err) {
      notifyErr(err);
    }
  };

  const readFileAsBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        const commaIndex = result.indexOf(',');
        resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
      };
      reader.onerror = () => reject(new Error('Could not read the selected PDF file.'));
      reader.readAsDataURL(file);
    });

  const handlePdfUpload = async (file: File) => {
    if (!user || !editingResource) return;
    if (file.size > 4 * 1024 * 1024) {
      notifyErr(new Error('PDF size must be 4 MB or smaller.'));
      return;
    }
    setUploadingPdf(true);
    try {
      const token = await user.getIdToken();
      const base64 = await readFileAsBase64(file);
      const res = await fetch('/api/upload-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          fileName: file.name,
          dataBase64: base64
        })
      });
      const json = (await res.json()) as { url?: string; fileName?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'PDF upload failed');
      }
      setEditingResource({
        ...editingResource,
        pdfUrl: json.url,
        pdfFileName: json.fileName || file.name
      });
      notifyOk(`Uploaded PDF: ${json.fileName || file.name}`);
    } catch (err) {
      notifyErr(err);
    } finally {
      setUploadingPdf(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Admin Console | Crystal Zymes"
        description="Crystal Zymes content management and enquiry inbox."
        path="/admin"
      />

      <section className="py-12 bg-[#F4F7F9] min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!authReady ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
              Checking administrator session...
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl p-8 text-center space-y-5">
              <h1 className="font-display font-bold text-2xl text-[#062B45]">
                Crystal Zymes Admin Portal
              </h1>
              <p className="text-sm text-slate-600">
                Sign in with your authorized Google account to manage enquiries, products, industries, resources, and contact details.
              </p>
              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full px-5 py-3 rounded-lg bg-[#062B45] text-white font-semibold text-sm hover:bg-[#083B5C] transition-brand"
              >
                Sign In with Google
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
              <h1 className="font-display font-bold text-xl text-[#062B45]">
                Access Restricted
              </h1>
              <p className="text-sm text-slate-600">
                The account <span className="font-semibold">{user.email}</span> does not have administrator privileges.
              </p>
              <button
                type="button"
                onClick={signOut}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#062B45]"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Header Bar */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-bold text-2xl text-[#062B45]">
                    Crystal Zymes Content &amp; Enquiry Manager
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Signed in as {user.email}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await seedInitialDatabase();
                        notifyOk('Default website content synced to Firestore.');
                      } catch (err) {
                        notifyErr(err);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-[#062B45] hover:border-[#00BFC1]"
                  >
                    <Database className="w-4 h-4 text-[#078F9C]" aria-hidden="true" />
                    <span>Sync Default Content</span>
                  </button>
                  <button
                    type="button"
                    onClick={signOut}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {statusToast && (
                <div role="status" className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{statusToast}</span>
                </div>
              )}

              {errorToast && (
                <div role="alert" className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-sm">
                  {errorToast}
                </div>
              )}

              {/* Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Inbox },
                  { id: 'products', label: `Products (${products.length})`, icon: Settings },
                  { id: 'industries', label: `Industries (${industries.length})`, icon: Settings },
                  { id: 'resources', label: `Resources (${resources.length})`, icon: Settings },
                  { id: 'settings', label: 'Company & Email Settings', icon: Settings }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as AdminTab)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-brand ${
                        active
                          ? 'bg-[#062B45] text-white'
                          : 'bg-white border border-slate-200 text-[#172B3A] hover:border-[#00BFC1]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: Enquiries */}
              {activeTab === 'enquiries' && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h2 className="font-display font-bold text-lg text-[#062B45]">
                    Submitted Business Enquiries
                  </h2>
                  {loadingAdmin ? (
                    <p className="text-sm text-slate-600">Loading enquiries...</p>
                  ) : enquiries.length === 0 ? (
                    <p className="text-sm text-slate-600">No enquiries recorded yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {enquiries.map((enq) => (
                        <div
                          key={enq.id}
                          className="border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base text-[#062B45] break-words">
                                {enq.subject}
                              </h3>
                              <p className="text-xs text-slate-600 mt-0.5 break-words">
                                {enq.fullName} &middot; {enq.companyName} &middot; {enq.businessEmail} &middot; {enq.phoneNumber} &middot; {enq.country}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                aria-label="Enquiry status"
                                value={enq.status}
                                onChange={async (e) => {
                                  try {
                                    await updateEnquiryStatus(
                                      enq.id,
                                      e.target.value as EnquiryStatus,
                                      enq.notificationStatus
                                    );
                                    notifyOk('Enquiry status updated.');
                                  } catch (err) {
                                    notifyErr(err);
                                  }
                                }}
                                className="px-2.5 py-1.5 rounded-md border border-slate-300 text-xs font-medium bg-white"
                              >
                                <option value="new">New</option>
                                <option value="in_review">In Review</option>
                                <option value="responded">Responded</option>
                                <option value="archived">Archived</option>
                              </select>
                              <button
                                type="button"
                                aria-label="Delete enquiry"
                                onClick={async () => {
                                  try {
                                    await deleteEnquiry(enq.id);
                                    notifyOk('Enquiry deleted.');
                                  } catch (err) {
                                    notifyErr(err);
                                  }
                                }}
                                className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <div className="text-xs text-slate-500 break-words">
                            Industry: <strong className="text-[#062B45]">{enq.industry}</strong> &middot; Product Interest: <strong className="text-[#062B45]">{enq.productInterest}</strong> &middot; Notification: <span className="font-mono">{enq.notificationStatus}</span>
                          </div>
                          <p className="text-sm text-slate-700 whitespace-pre-line break-words bg-[#F4F7F9] p-3.5 rounded-md">
                            {enq.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Products CMS */}
              {activeTab === 'products' && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg text-[#062B45]">
                      Manage Products
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setProductAppsText('');
                        setEditingProduct({
                          id: `prod_${Date.now()}`,
                          name: '',
                          categorySlug: 'microbial-cultures',
                          description: '',
                          applications: [],
                          specifications: 'Contact us for product specifications.',
                          packaging: 'Contact us for product specifications.',
                          storage: 'Contact us for product specifications.',
                          dataSheetUrl: '',
                          visualKey: 'microbial-cultures',
                          imageUrl: '',
                          displayOrder: products.length + 1,
                          isPublished: true
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00BFC1] text-[#062B45] text-xs font-bold"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Product</span>
                    </button>
                  </div>

                  {editingProduct && (
                    <form onSubmit={handleSaveProduct} className="border border-slate-200 rounded-lg p-5 space-y-4 bg-[#F4F7F9]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Product Name</label>
                          <input
                            type="text"
                            required
                            value={editingProduct.name}
                            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Category</label>
                          <select
                            value={editingProduct.categorySlug}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                categorySlug: e.target.value as ProductCategorySlug
                              })
                            }
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          >
                            <option value="microbial-cultures">Microbial Cultures</option>
                            <option value="dairy-enzymes">Dairy Enzymes</option>
                            <option value="food-processing-enzymes">Food Processing Enzymes</option>
                            <option value="brewing-enzymes">Brewing Enzymes</option>
                            <option value="detergent-enzymes">Detergent Enzymes</option>
                            <option value="animal-feed-enzymes">Animal Feed Enzymes</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Description</label>
                        <textarea
                          rows={3}
                          required
                          value={editingProduct.description}
                          onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Specifications</label>
                          <input
                            type="text"
                            value={editingProduct.specifications}
                            onChange={(e) => setEditingProduct({ ...editingProduct, specifications: e.target.value })}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Packaging</label>
                          <input
                            type="text"
                            value={editingProduct.packaging}
                            onChange={(e) => setEditingProduct({ ...editingProduct, packaging: e.target.value })}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Storage Requirements</label>
                          <input
                            type="text"
                            value={editingProduct.storage}
                            onChange={(e) => setEditingProduct({ ...editingProduct, storage: e.target.value })}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Applications (comma-separated)</label>
                          <input
                            type="text"
                            value={productAppsText}
                            onChange={(e) => setProductAppsText(e.target.value)}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Image URL (optional)</label>
                          <input
                            type="text"
                            value={editingProduct.imageUrl || ''}
                            onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button type="submit" className="px-4 py-2 rounded-lg bg-[#062B45] text-white text-xs font-semibold">
                          Save Product
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="divide-y divide-slate-100">
                    {products.map((prod) => (
                      <div key={prod.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-sm text-[#062B45]">{prod.name}</div>
                          <div className="text-xs text-slate-500">{prod.categorySlug}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setProductAppsText(prod.applications.join(', '));
                              setEditingProduct(prod);
                            }}
                            className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold hover:border-[#00BFC1]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(prod.id).then(() => notifyOk('Product deleted.')).catch(notifyErr)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Industries CMS */}
              {activeTab === 'industries' && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                  <h2 className="font-display font-bold text-lg text-[#062B45]">
                    Manage Industry Sections
                  </h2>

                  {editingIndustry && (
                    <form onSubmit={handleSaveIndustry} className="border border-slate-200 rounded-lg p-5 space-y-4 bg-[#F4F7F9]">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Industry Title</label>
                        <input
                          type="text"
                          required
                          value={editingIndustry.title}
                          onChange={(e) => setEditingIndustry({ ...editingIndustry, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Summary</label>
                        <input
                          type="text"
                          required
                          value={editingIndustry.summary}
                          onChange={(e) => setEditingIndustry({ ...editingIndustry, summary: e.target.value })}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Full Description</label>
                        <textarea
                          rows={3}
                          required
                          value={editingIndustry.description}
                          onChange={(e) => setEditingIndustry({ ...editingIndustry, description: e.target.value })}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Applications (comma-separated)</label>
                          <input
                            type="text"
                            value={industryAppsText}
                            onChange={(e) => setIndustryAppsText(e.target.value)}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Related Categories (comma-separated)</label>
                          <input
                            type="text"
                            value={industryCatsText}
                            onChange={(e) => setIndustryCatsText(e.target.value)}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button type="submit" className="px-4 py-2 rounded-lg bg-[#062B45] text-white text-xs font-semibold">
                          Save Industry
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingIndustry(null)}
                          className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="divide-y divide-slate-100">
                    {industries.map((ind) => (
                      <div key={ind.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-sm text-[#062B45]">{ind.title}</div>
                          <div className="text-xs text-slate-500">{ind.summary}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIndustryAppsText(ind.applications.join(', '));
                            setIndustryCatsText(ind.relatedCategories.join(', '));
                            setEditingIndustry(ind);
                          }}
                          className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold hover:border-[#00BFC1] shrink-0"
                        >
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Resources & PDFs CMS */}
              {activeTab === 'resources' && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg text-[#062B45]">
                      Manage Resources &amp; PDFs
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingResource({
                          id: `res_${Date.now()}`,
                          title: '',
                          slug: `resource-${Date.now()}`,
                          type: 'Technical Articles',
                          summary: '',
                          content: '',
                          pdfUrl: '',
                          pdfFileName: '',
                          readingTime: '4 min read',
                          isPublished: true
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00BFC1] text-[#062B45] text-xs font-bold"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Resource</span>
                    </button>
                  </div>

                  {editingResource && (
                    <form onSubmit={handleSaveResource} className="border border-slate-200 rounded-lg p-5 space-y-4 bg-[#F4F7F9]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Title</label>
                          <input
                            type="text"
                            required
                            value={editingResource.title}
                            onChange={(e) => setEditingResource({ ...editingResource, title: e.target.value })}
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Category</label>
                          <select
                            value={editingResource.type}
                            onChange={(e) =>
                              setEditingResource({
                                ...editingResource,
                                type: e.target.value as ResourceType
                              })
                            }
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          >
                            <option value="Technical Articles">Technical Articles</option>
                            <option value="Application Guides">Application Guides</option>
                            <option value="Product Data Sheets">Product Data Sheets</option>
                            <option value="Frequently Asked Questions">Frequently Asked Questions</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Summary</label>
                        <textarea
                          rows={2}
                          required
                          value={editingResource.summary}
                          onChange={(e) => setEditingResource({ ...editingResource, summary: e.target.value })}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Article / Document Content</label>
                        <textarea
                          rows={6}
                          required
                          value={editingResource.content}
                          onChange={(e) => setEditingResource({ ...editingResource, content: e.target.value })}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Attached PDF URL (only if uploaded)</label>
                          <input
                            type="text"
                            value={editingResource.pdfUrl || ''}
                            onChange={(e) => setEditingResource({ ...editingResource, pdfUrl: e.target.value })}
                            placeholder="Upload a PDF or paste verified document URL"
                            className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold cursor-pointer hover:border-[#00BFC1]">
                            <FileUp className="w-4 h-4 text-[#078F9C]" />
                            <span>{uploadingPdf ? 'Uploading PDF...' : 'Upload PDF File'}</span>
                            <input
                              type="file"
                              accept="application/pdf"
                              className="sr-only"
                              disabled={uploadingPdf}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handlePdfUpload(file);
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button type="submit" className="px-4 py-2 rounded-lg bg-[#062B45] text-white text-xs font-semibold">
                          Save Resource
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingResource(null)}
                          className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="divide-y divide-slate-100">
                    {resources.map((res) => (
                      <div key={res.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-sm text-[#062B45]">{res.title}</div>
                          <div className="text-xs text-slate-500">
                            {res.type} {res.pdfUrl ? '· PDF Attached' : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingResource(res)}
                            className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold hover:border-[#00BFC1]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteResource(res.id).then(() => notifyOk('Resource deleted.')).catch(notifyErr)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 5: Company & Contact / Email Settings */}
              {activeTab === 'settings' && (
                <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                  <h2 className="font-display font-bold text-lg text-[#062B45]">
                    Company Information, Contact Details &amp; Email Notification Config
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Telephone</label>
                      <input
                        type="text"
                        required
                        value={settingsForm.telephone}
                        onChange={(e) => setSettingsForm({ ...settingsForm, telephone: e.target.value })}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">WhatsApp Number</label>
                      <input
                        type="text"
                        required
                        value={settingsForm.whatsappNumber}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Public Business Email
                      </label>
                      <input
                        type="email"
                        value={settingsForm.publicEmail}
                        onChange={(e) => setSettingsForm({ ...settingsForm, publicEmail: e.target.value })}
                        placeholder="champcryst@gmail.com"
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Enquiry Notification Destination Email (Private Admin Routing)
                      </label>
                      <input
                        type="email"
                        value={notifEmail}
                        onChange={(e) => setNotifEmail(e.target.value)}
                        placeholder="Destination email for alerts (optional)"
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#062B45]">
                      <input
                        type="checkbox"
                        checked={notifEnabled}
                        onChange={(e) => setNotifEnabled(e.target.checked)}
                      />
                      <span>Enable email notifications for new enquiries</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">LinkedIn URL</label>
                      <input
                        type="url"
                        value={settingsForm.linkedinUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, linkedinUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">X / Twitter URL</label>
                      <input
                        type="url"
                        value={settingsForm.twitterUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, twitterUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Company Introduction</label>
                    <textarea
                      rows={3}
                      value={settingsForm.introDescription}
                      onChange={(e) => setSettingsForm({ ...settingsForm, introDescription: e.target.value })}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Our Mission</label>
                      <textarea
                        rows={3}
                        value={settingsForm.mission}
                        onChange={(e) => setSettingsForm({ ...settingsForm, mission: e.target.value })}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Our Vision</label>
                      <textarea
                        rows={3}
                        value={settingsForm.vision}
                        onChange={(e) => setSettingsForm({ ...settingsForm, vision: e.target.value })}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                      />
                    </div>
                  </div>

                  <div className="bg-[#EAF6F8] border border-[#00BFC1]/30 rounded-lg p-4 space-y-2 text-xs text-[#062B45]">
                    <p className="font-bold">Zero-SMTP Gmail Delivery Script (Optional Google Apps Script)</p>
                    <p className="text-slate-700 leading-relaxed">
                      Form submissions already deliver via the built-in browser FormSubmit script to <span className="font-semibold">champcryst@gmail.com</span>. If you prefer direct Google Gmail delivery with zero third-party activation, paste this script into{' '}
                      <span className="font-mono">script.google.com</span>, deploy as a Web App (&quot;Anyone&quot;), and set its URL as <span className="font-mono">APPS_SCRIPT_WEBHOOK_URL</span> in your app secrets:
                    </p>
                    <pre className="bg-white border border-slate-200 rounded p-3 overflow-x-auto text-[11px] font-mono text-slate-800">{`function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  MailApp.sendEmail({
    to: "champcryst@gmail.com",
    replyTo: d.businessEmail,
    subject: "[Crystal Zymes Enquiry] " + d.subject,
    body: "Ref: " + d.referenceId + "\\nName: " + d.fullName + "\\nCompany: " + d.companyName +
          "\\nEmail: " + d.businessEmail + "\\nPhone: " + d.phoneNumber + "\\nCountry: " + d.country +
          "\\nIndustry: " + d.industry + "\\nProduct: " + d.productInterest + "\\n\\n" + d.message
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`}</pre>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#062B45] text-white text-sm font-semibold hover:bg-[#083B5C]"
                  >
                    <Save className="w-4 h-4 text-[#00BFC1]" />
                    <span>Save Company &amp; Contact Settings</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
