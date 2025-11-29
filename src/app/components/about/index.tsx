'use client';
import Hero from '@/app/reusable/hero';
import AboutOwner from './owner';
import ChooseUs from './choose';
import AboutCompany from './about';
import { useDataStore } from '@/store/zustand/data';

const AboutUSPage = () => {
  const { fontFamily } = useDataStore();
  return (
    <div className={fontFamily}>
      <Hero
        title="About us"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="flex w-full flex-col items-center gap-16 bg-gray-100 px-5 pb-[105px] pt-14 md:px-10 lg:gap-20 lg:px-24 2xl:px-48 3xl:px-96">
        <AboutCompany />
        <ChooseUs />
        <AboutOwner />
      </div>
    </div>
  );
};

export default AboutUSPage;
