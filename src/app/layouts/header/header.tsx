'use client';
import NavBar from './navbar';
import CompanyLogo from '@/assets/images/logo.png';
import Image from 'next/image';
import { useDataStore } from '@/store/zustand/data';
import { usePathname } from 'next/navigation';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';

const Header = () => {
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');
  const { facilityLogo } = useDataStore();
  return (
    <div
      className={twMerge(
        'sticky top-0 z-10 flex h-auto w-full items-center justify-center bg-white px-5 py-3',
        !isHomepageEdit ? 'md:px-10 lg:px-24 2xl:px-48 3xl:px-96' : '',
      )}
    >
      <div className="flex w-full max-w-screen-3xl items-center justify-start lg:justify-between">
        <Link href="/dashboard/homepage">
          <Image
            src={facilityLogo || CompanyLogo.src}
            alt="Company Logo"
            width={44}
            height={44}
            className="h-full max-h-11 w-full max-w-11 hover:cursor-pointer"
          />
        </Link>
        <NavBar />
      </div>
    </div>
  );
};

export default Header;
