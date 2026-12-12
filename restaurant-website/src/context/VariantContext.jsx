import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const VariantContext = createContext(null);

const SECTIONS = [
  'Header',
  'Hero',
  'HeroIntroduction',
  'About',
  'FeaturedMenu',
  'MenuCategories',
  'SpecialOffers',
  'Gallery',
  'Chef',
  'Testimonials',
  'Reservation',
  'Footer',
];

const DEFAULT_VARIANTS = Object.fromEntries(SECTIONS.map(s => [s, 'A']));

const STORAGE_KEY = 'restaurant-variants';

export function VariantProvider({ children }) {
  const [variants, setVariants] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...DEFAULT_VARIANTS, ...parsed };
      }
    } catch (e) {
      console.warn('Failed to load variants from localStorage', e);
    }
    return DEFAULT_VARIANTS;
  });

  const [activeSection, setActiveSection] = useState('Header');
  const [previewMode, setPreviewMode] = useState('desktop');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(variants));
    } catch (e) {
      console.warn('Failed to save variants to localStorage', e);
    }
  }, [variants]);

  const setVariant = useCallback((section, variant) => {
    setVariants(prev => ({ ...prev, [section]: variant }));
  }, []);

  const resetAll = useCallback(() => {
    setVariants(DEFAULT_VARIANTS);
  }, []);

  const resetSection = useCallback((section) => {
    setVariants(prev => ({ ...prev, [section]: DEFAULT_VARIANTS[section] }));
  }, []);

  const value = {
    variants,
    setVariant,
    resetAll,
    resetSection,
    activeSection,
    setActiveSection,
    previewMode,
    setPreviewMode,
    sections: SECTIONS,
  };

  return (
    <VariantContext.Provider value={value}>
      {children}
    </VariantContext.Provider>
  );
}

export function useVariants() {
  const context = useContext(VariantContext);
  if (!context) {
    throw new Error('useVariants must be used within a VariantProvider');
  }
  return context;
}