import { useVariants } from '../context/VariantContext';
import { lazy, Suspense } from 'react';

const SECTION_COMPONENTS = {
  Header: {
    A: lazy(() => import('../components/Header/HeaderA')),
    B: lazy(() => import('../components/Header/HeaderB')),
    C: lazy(() => import('../components/Header/HeaderC')),
  },
  Hero: {
    A: lazy(() => import('../components/Hero/HeroA')),
    B: lazy(() => import('../components/Hero/HeroB')),
    C: lazy(() => import('../components/Hero/HeroC')),
  },
  HeroIntroduction: {
    A: lazy(() => import('../components/HeroIntroduction/HeroIntroductionA')),
    B: lazy(() => import('../components/HeroIntroduction/HeroIntroductionB')),
    C: lazy(() => import('../components/HeroIntroduction/HeroIntroductionC')),
  },
  About: {
    A: lazy(() => import('../components/About/AboutA')),
    B: lazy(() => import('../components/About/AboutB')),
    C: lazy(() => import('../components/About/AboutC')),
  },
  FeaturedMenu: {
    A: lazy(() => import('../components/FeaturedMenu/FeaturedMenuA')),
    B: lazy(() => import('../components/FeaturedMenu/FeaturedMenuB')),
    C: lazy(() => import('../components/FeaturedMenu/FeaturedMenuC')),
  },
  MenuCategories: {
    A: lazy(() => import('../components/MenuCategories/MenuCategoriesA')),
    B: lazy(() => import('../components/MenuCategories/MenuCategoriesB')),
    C: lazy(() => import('../components/MenuCategories/MenuCategoriesC')),
  },
  SpecialOffers: {
    A: lazy(() => import('../components/SpecialOffers/SpecialOffersA')),
    B: lazy(() => import('../components/SpecialOffers/SpecialOffersB')),
    C: lazy(() => import('../components/SpecialOffers/SpecialOffersC')),
  },
  Gallery: {
    A: lazy(() => import('../components/Gallery/GalleryA')),
    B: lazy(() => import('../components/Gallery/GalleryB')),
    C: lazy(() => import('../components/Gallery/GalleryC')),
  },
  Chef: {
    A: lazy(() => import('../components/Chef/ChefA')),
    B: lazy(() => import('../components/Chef/ChefB')),
    C: lazy(() => import('../components/Chef/ChefC')),
  },
  Testimonials: {
    A: lazy(() => import('../components/Testimonials/TestimonialsA')),
    B: lazy(() => import('../components/Testimonials/TestimonialsB')),
    C: lazy(() => import('../components/Testimonials/TestimonialsC')),
  },
  Reservation: {
    A: lazy(() => import('../components/Reservation/ReservationA')),
    B: lazy(() => import('../components/Reservation/ReservationB')),
    C: lazy(() => import('../components/Reservation/ReservationC')),
  },
  Footer: {
    A: lazy(() => import('../components/Footer/FooterA')),
    B: lazy(() => import('../components/Footer/FooterB')),
    C: lazy(() => import('../components/Footer/FooterC')),
  },
};

function SectionSkeleton({ section }) {
  return (
    <section 
      className="min-h-[200px] flex items-center justify-center bg-gray-50 border border-gray-200 animate-pulse"
      data-section={section}
    >
      <div className="text-center text-gray-400">
        <div className="text-2xl font-medium mb-2">{section}</div>
        <div className="text-sm">Đang tải...</div>
      </div>
    </section>
  );
}

export default function SectionWrapper({ section }) {
  const { variants } = useVariants();
  const variant = variants[section] || 'A';
  const Component = SECTION_COMPONENTS[section]?.[variant];

  if (!Component) {
    return <SectionSkeleton section={section} />;
  }

  return (
    <Suspense fallback={<SectionSkeleton section={section} />}>
      <Component />
    </Suspense>
  );
}