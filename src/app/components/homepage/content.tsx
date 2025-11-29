'use client';
import About from './about';
import CompanyDetails from './company-details';
import Location from './location';
import ProductDetails from './product-details';
import Testimonials from './testimonials';
import FAQ from './faq';
import Review from './review';
import { twMerge } from 'tailwind-merge';
import { usePathname } from 'next/navigation';

const Content = () => {
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');
  return (
    <div
      className={twMerge(
        'mt-[687px] flex w-full flex-col items-center justify-center gap-20 bg-gray-100 px-5 pb-[105px] pt-14',
        !isHomepageEdit
          ? 'md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96'
          : '',
      )}
    >
      <div
        id="company-details"
        className="flex w-full scroll-mt-28 justify-center"
      >
        <CompanyDetails />
      </div>
      <div
        id="product-details"
        className="flex w-full scroll-mt-28 justify-center"
      >
        <ProductDetails />
      </div>
      <div
        id="testimonials"
        className="flex w-full scroll-mt-28 justify-center"
      >
        <Testimonials />
      </div>
      <div id="about" className="flex w-full scroll-mt-28 justify-center">
        <About />
      </div>
      <div id="location" className="flex w-full scroll-mt-28 justify-center">
        <Location />
      </div>
      <div id="faq" className="flex w-full scroll-mt-28 justify-center">
        <FAQ />
      </div>
      <div id="review" className="flex w-full scroll-mt-28 justify-center">
        <Review />
      </div>
    </div>
  );
};

export default Content;
