'use client';
import { useState } from 'react';
import Sidebar from '../sidebar';
import Header from '../header/header';
import Footer from '../footer/footer';
import { twMerge } from 'tailwind-merge';
import { usePathname } from 'next/navigation';
import EditorHeader from '../sidebar/header-edit';
import Settings from '@/app/components/sidebar/settings';
import { useGetWebsite } from '@/api/website/get';
import Spinner from '@/app/reusable/spinner';

const CustomerLayout = ({ children }: { children: React.ReactNode }) => {
  const [showCustomization, setShowCustomization] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');

  const { isLoading } = useGetWebsite({ id: 0 });

  const getGridLayout = () => {
    if (isSidebarOpen && !isExpanded) {
      return 'grid grid-cols-[0px_auto_0px]';
    } else if (isSidebarOpen && isExpanded) {
      return 'grid grid-cols-[320px_auto_0px]';
    } else if (showCustomization && !isExpanded) {
      return 'grid grid-cols-[0px_auto_410px]';
    } else if (showCustomization) {
      return 'grid grid-cols-[320px_auto_410px]';
    }
    return isExpanded
      ? 'grid grid-cols-[320px_auto_0px]'
      : 'grid grid-cols-[0px_auto]';
  };

  return (
    <>
      <EditorHeader isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      <div
        className={twMerge(
          'h-screen w-full',
          getGridLayout(),
          !isHomepageEdit ? 'flex' : '',
        )}
      >
        <Sidebar
          onCustomizationClick={() => setShowCustomization(true)}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
        />
        <div
          className={twMerge(
            'max-h-screen w-full',
            isHomepageEdit
              ? 'max-h-screen w-full overflow-auto bg-gray-100 px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
              : '',
          )}
        >
          {isLoading ? (
            <div className="flex min-h-[100vh] items-center justify-center">
              <Spinner />
            </div>
          ) : (
            <>
              <Header />
              {children}
              <Footer />
            </>
          )}
        </div>
        {showCustomization && isHomepageEdit ? (
          <Settings
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
            setShowCustomization={setShowCustomization}
            // isExpanded={isExpanded}
            // setIsExpanded={setIsExpanded}
          />
        ) : null}
      </div>
    </>
  );
};

export default CustomerLayout;
