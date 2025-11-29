'use client';

import { data } from '@/app/data';
import Sidebar from './sidebar';
import ReservationTabs from './reservation-tabs';
import AvailableUnits from './available-units';
import Details from './details';
import Unit from './unit';
import { twMerge } from 'tailwind-merge';

const TenantProfilePage = () => {
  return (
    <div
      className={twMerge(
        'w-full justify-center bg-gray-100',
        `font-${data.fontFamily}`,
      )}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-screen-3xl flex-col justify-center gap-[47px] px-4 py-[60px] md:flex-row md:px-10 lg:px-24 2xl:px-48 3xl:px-96">
        <Sidebar />
        <main className="flex w-full flex-col gap-6">
          <ReservationTabs />
          <Unit />
          <Details />
          <AvailableUnits />
        </main>
      </div>
    </div>
  );
};

export default TenantProfilePage;
