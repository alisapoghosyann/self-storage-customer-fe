'use client';
import Hero from '@/app/reusable/hero';
import ChooseUs from './choose';
import Banner from './banner';
import Reviews from './reviews';
import CompanyInformation from './information';
import PlanCard from './plan';
import { useDataStore } from '@/store/zustand/data';
import { useParams } from 'next/navigation';

const PackageDetail = () => {
  const { fontFamily } = useDataStore();
  const { packageId } = useParams();
  const packageIdNumber = Number(packageId);
  return (
    <div className={fontFamily}>
      <Hero
        title="Storage Package Detail"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="flex w-full flex-col items-center gap-20 bg-gray-100 px-5 pb-[105px] pt-14 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
        <PlanCard packageIdFromParams={packageIdNumber} />
        <ChooseUs />
        <Banner />
        <Reviews />
        <CompanyInformation />
      </div>
    </div>
  );
};

export default PackageDetail;
