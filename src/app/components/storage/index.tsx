'use client';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import { data } from '@/app/data';
import Info from './Info';
import HeadStorage from './Head-Storage';
import StoragePackages from './storage-packages';
import CompanyInformation from './information';
import CompanyDetails from './company-details';
import { useParams } from 'next/navigation';

const CustomerStoragePage = () => {
  const { facilityId } = useParams();
  const facilityIdNumber = Number(facilityId);
  return (
    <div
      className={twMerge(
        'w-full justify-center bg-gray-100',
        `font-${data.fontFamily}`,
      )}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-screen-3xl flex-col justify-center gap-[47px] px-4 py-[60px] md:px-10 lg:px-24 2xl:px-48 3xl:px-96">
        <div className="flex w-full flex-col gap-8 md:flex-row">
          <div className="flex w-full flex-col gap-6">
            <HeadStorage />
            <StoragePackages facilityIdFromParams={facilityIdNumber} />
          </div>
          <Info />
        </div>
        <CompanyDetails />
        <CompanyInformation />
      </div>
    </div>
  );
};

export default CustomerStoragePage;
