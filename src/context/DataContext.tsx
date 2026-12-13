import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';
import {
  DEFAULT_INDUSTRIES,
  DEFAULT_NOTIFICATION_DESTINATION,
  DEFAULT_PRODUCTS,
  DEFAULT_RESOURCES,
  DEFAULT_SITE_SETTINGS,
  VISUAL_KEY_IMAGE_MAP
} from '../data/seedContent';
import {
  AdminNotificationConfig,
  EnquiryRecord,
  EnquiryStatus,
  IndustrySection,
  NotificationStatus,
  ProductItem,
  ResourceItem,
  SiteSettings
} from '../types/crystalZymes';

const BOOTSTRAPPED_ADMIN_EMAIL = 'c7739269@gmail.com';

interface DataContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  siteSettings: SiteSettings;
  industries: IndustrySection[];
  products: ProductItem[];
  resources: ResourceItem[];
  enquiries: EnquiryRecord[];
  adminConfig: AdminNotificationConfig;
  loadingPublic: boolean;
  loadingAdmin: boolean;
  refreshPublicData: () => Promise<void>;
  refreshAdminData: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  saveSiteSettings: (settings: SiteSettings) => Promise<void>;
  saveAdminConfig: (config: AdminNotificationConfig) => Promise<void>;
  saveProduct: (product: ProductItem) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  saveIndustry: (industry: IndustrySection) => Promise<void>;
  saveResource: (resource: ResourceItem) => Promise<void>;
  deleteResource: (id: string) => Promise<void>;
  updateEnquiryStatus: (
    id: string,
    status: EnquiryStatus,
    notificationStatus: NotificationStatus
  ) => Promise<void>;
  deleteEnquiry: (id: string) => Promise<void>;
  seedInitialDatabase: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [industries, setIndustries] = useState<IndustrySection[]>(DEFAULT_INDUSTRIES);
  const [products, setProducts] = useState<ProductItem[]>(DEFAULT_PRODUCTS);
  const [resources, setResources] = useState<ResourceItem[]>(DEFAULT_RESOURCES);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [adminConfig, setAdminConfig] = useState<AdminNotificationConfig>({
    destinationEmail: DEFAULT_NOTIFICATION_DESTINATION,
    emailEnabled: true
  });

  const [loadingPublic, setLoadingPublic] = useState(true);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  const refreshPublicData = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const settingsRef = doc(db, 'siteSettings', 'main');
      const settingsSnap = await getDoc(settingsRef);
      if (settingsSnap.exists()) {
        const stored = settingsSnap.data() as Partial<SiteSettings>;
        setSiteSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...stored,
          publicEmail: (stored.publicEmail || '').trim() || DEFAULT_SITE_SETTINGS.publicEmail
        });
      }

      const indQuery = query(collection(db, 'industries'), orderBy('displayOrder', 'asc'), limit(20));
      const indSnap = await getDocs(indQuery);
      if (!indSnap.empty) {
        setIndustries(
          indSnap.docs.map((d) => {
            const item = d.data() as IndustrySection;
            return {
              ...item,
              id: d.id,
              imageUrl: item.imageUrl || VISUAL_KEY_IMAGE_MAP[item.visualKey] || ''
            };
          })
        );
      }

      const prodQuery = query(collection(db, 'products'), orderBy('displayOrder', 'asc'), limit(50));
      const prodSnap = await getDocs(prodQuery);
      if (!prodSnap.empty) {
        setProducts(
          prodSnap.docs.map((d) => {
            const item = d.data() as ProductItem;
            return {
              ...item,
              id: d.id,
              imageUrl: item.imageUrl || VISUAL_KEY_IMAGE_MAP[item.visualKey] || ''
            };
          })
        );
      }

      const resQuery = query(collection(db, 'resources'), limit(50));
      const resSnap = await getDocs(resQuery);
      if (!resSnap.empty) {
        setResources(resSnap.docs.map((d) => ({ ...(d.data() as ResourceItem), id: d.id })));
      }
    } catch (err) {
      // Keep verified defaults rendered if network is unreachable; log structured error if permission denied
      console.warn('Public Firestore fetch fallback active:', err);
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  const checkAdminRole = useCallback(async (currentUser: User | null): Promise<boolean> => {
    if (!currentUser || !currentUser.emailVerified) return false;
    if (currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
    try {
      const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
      return adminDoc.exists() && adminDoc.data()?.role === 'admin';
    } catch {
      return false;
    }
  }, []);

  const refreshAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingAdmin(true);
    try {
      const enqQuery = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100));
      const enqSnap = await getDocs(enqQuery);
      setEnquiries(enqSnap.docs.map((d) => ({ ...(d.data() as EnquiryRecord), id: d.id })));

      const cfgSnap = await getDoc(doc(db, 'adminConfig', 'notifications'));
      if (cfgSnap.exists()) {
        setAdminConfig(cfgSnap.data() as AdminNotificationConfig);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'enquiries');
    } finally {
      setLoadingAdmin(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      const adminFlag = await checkAdminRole(nextUser);
      setIsAdmin(adminFlag);
      setAuthReady(true);
    });
    return unsubscribe;
  }, [checkAdminRole]);

  useEffect(() => {
    if (authReady && isAdmin) {
      refreshAdminData();
    } else {
      setEnquiries([]);
    }
  }, [authReady, isAdmin, refreshAdminData]);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setIsAdmin(false);
    setEnquiries([]);
  };

  const saveSiteSettings = async (settings: SiteSettings) => {
    if (!auth.currentUser) throw new Error('Authentication required');
    const path = 'siteSettings/main';
    try {
      const payload = {
        companyName: settings.companyName.trim().slice(0, 100),
        tagline: settings.tagline.trim().slice(0, 200),
        introDescription: settings.introDescription.trim().slice(0, 1000),
        mission: settings.mission.trim().slice(0, 600),
        vision: settings.vision.trim().slice(0, 600),
        telephone: settings.telephone.trim().slice(0, 30),
        whatsappNumber: settings.whatsappNumber.trim().slice(0, 30),
        whatsappUrl: settings.whatsappUrl.trim().slice(0, 200),
        publicEmail: (settings.publicEmail || '').trim().slice(0, 160),
        linkedinUrl: (settings.linkedinUrl || '').trim().slice(0, 300),
        twitterUrl: (settings.twitterUrl || '').trim().slice(0, 300),
        facebookUrl: (settings.facebookUrl || '').trim().slice(0, 300),
        instagramUrl: (settings.instagramUrl || '').trim().slice(0, 300),
        updatedAt: serverTimestamp(),
        updatedBy: auth.currentUser.uid
      };
      await setDoc(doc(db, 'siteSettings', 'main'), payload);
      setSiteSettings({ ...settings, ...payload });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const saveAdminConfig = async (config: AdminNotificationConfig) => {
    if (!auth.currentUser) throw new Error('Authentication required');
    const path = 'adminConfig/notifications';
    try {
      const payload = {
        destinationEmail: config.destinationEmail.trim().slice(0, 160),
        emailEnabled: Boolean(config.emailEnabled),
        updatedAt: serverTimestamp(),
        updatedBy: auth.currentUser.uid
      };
      await setDoc(doc(db, 'adminConfig', 'notifications'), payload);
      setAdminConfig({ ...config, ...payload });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const saveProduct = async (product: ProductItem) => {
    const path = `products/${product.id}`;
    try {
      const payload = {
        name: product.name.trim().slice(0, 140),
        categorySlug: product.categorySlug,
        description: product.description.trim().slice(0, 1500),
        applications: product.applications.slice(0, 12).map((s) => s.trim().slice(0, 200)).filter(Boolean),
        specifications: (product.specifications || 'Contact us for product specifications.').trim().slice(0, 1000),
        packaging: (product.packaging || 'Contact us for product specifications.').trim().slice(0, 500),
        storage: (product.storage || 'Contact us for product specifications.').trim().slice(0, 500),
        dataSheetUrl: (product.dataSheetUrl || '').trim().slice(0, 500),
        visualKey: product.visualKey.trim().slice(0, 80),
        imageUrl: (product.imageUrl || '').trim().slice(0, 500),
        displayOrder: Number(product.displayOrder) || 0,
        isPublished: Boolean(product.isPublished),
        updatedAt: serverTimestamp()
      };
      await setDoc(doc(db, 'products', product.id), payload);
      await refreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteProduct = async (id: string) => {
    const path = `products/${id}`;
    try {
      await deleteDoc(doc(db, 'products', id));
      await refreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const saveIndustry = async (industry: IndustrySection) => {
    const path = `industries/${industry.id}`;
    try {
      const payload = {
        title: industry.title.trim().slice(0, 140),
        slug: industry.slug.trim().slice(0, 80),
        summary: industry.summary.trim().slice(0, 400),
        description: industry.description.trim().slice(0, 1500),
        applications: industry.applications.slice(0, 12).map((s) => s.trim().slice(0, 200)).filter(Boolean),
        relatedCategories: industry.relatedCategories.slice(0, 12).map((s) => s.trim().slice(0, 200)).filter(Boolean),
        visualKey: industry.visualKey.trim().slice(0, 80),
        imageUrl: (industry.imageUrl || '').trim().slice(0, 500),
        displayOrder: Number(industry.displayOrder) || 0,
        updatedAt: serverTimestamp()
      };
      await setDoc(doc(db, 'industries', industry.id), payload);
      await refreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const saveResource = async (resource: ResourceItem) => {
    const path = `resources/${resource.id}`;
    try {
      const payload = {
        title: resource.title.trim().slice(0, 200),
        slug: resource.slug.trim().slice(0, 120),
        type: resource.type,
        summary: resource.summary.trim().slice(0, 600),
        content: resource.content.trim().slice(0, 8000),
        pdfUrl: (resource.pdfUrl || '').trim().slice(0, 500),
        pdfFileName: (resource.pdfFileName || '').trim().slice(0, 160),
        readingTime: (resource.readingTime || '4 min read').trim().slice(0, 40),
        isPublished: Boolean(resource.isPublished),
        updatedAt: serverTimestamp()
      };
      await setDoc(doc(db, 'resources', resource.id), payload);
      await refreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteResource = async (id: string) => {
    const path = `resources/${id}`;
    try {
      await deleteDoc(doc(db, 'resources', id));
      await refreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const updateEnquiryStatus = async (
    id: string,
    status: EnquiryStatus,
    notificationStatus: NotificationStatus
  ) => {
    const path = `enquiries/${id}`;
    try {
      await updateDoc(doc(db, 'enquiries', id), {
        status,
        notificationStatus,
        updatedAt: serverTimestamp()
      });
      await refreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const deleteEnquiry = async (id: string) => {
    const path = `enquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      await refreshAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const seedInitialDatabase = async () => {
    if (!auth.currentUser) throw new Error('Authentication required');
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'siteSettings', 'main'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
        updatedBy: auth.currentUser.uid
      });
      for (const ind of DEFAULT_INDUSTRIES) {
        const { id, ...rest } = ind;
        batch.set(doc(db, 'industries', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const prod of DEFAULT_PRODUCTS) {
        const { id, ...rest } = prod;
        batch.set(doc(db, 'products', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const res of DEFAULT_RESOURCES) {
        const { id, ...rest } = res;
        batch.set(doc(db, 'resources', id), { ...rest, updatedAt: serverTimestamp() });
      }
      await batch.commit();
      await refreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'batch_seed');
    }
  };

  return (
    <DataContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        siteSettings,
        industries,
        products,
        resources,
        enquiries,
        adminConfig,
        loadingPublic,
        loadingAdmin,
        refreshPublicData,
        refreshAdminData,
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
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
