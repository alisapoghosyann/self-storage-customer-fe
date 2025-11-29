'use client';
import { twMerge } from 'tailwind-merge';
import Main from './main';
import { useDataStore } from '@/store/zustand/data';
//import { useGetWebsite } from '@/api/website/get';

const HomePage = () => {
  const { fontFamily } = useDataStore();

  return (
    <div
      className={twMerge(
        'grid min-h-screen grid-rows-[0px_1fr_0px] justify-items-center',
        fontFamily,
      )}
    >
      <Main />
    </div>
  );
};

export default HomePage;
