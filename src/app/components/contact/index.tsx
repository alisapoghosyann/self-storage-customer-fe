'use client';
import Hero from '@/app/reusable/hero';
import Location from '../homepage/location';
import GetInTouch from './get-in-touch';
import { useDataStore } from '@/store/zustand/data';

const ContactUSPage = () => {
  const { fontFamily } = useDataStore();
  return (
    <div className={fontFamily}>
      <Hero
        title="Contact Us"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="flex w-full flex-col items-center gap-20 bg-gray-100 px-5 pb-[105px] pt-14 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
        <GetInTouch />
        <Location />
      </div>
    </div>
  );
};

export default ContactUSPage;
