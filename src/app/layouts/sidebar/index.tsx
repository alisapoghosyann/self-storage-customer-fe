'use client';

import { Text, TextStyle } from '@/app/elements/typography/text';
import { usePathname } from 'next/navigation';
import { twMerge } from 'tailwind-merge';
import PreviousIcon from '@/assets/icons/chevron-right.svg';
import NextIcon from '@/assets/icons/chevron-left.svg';
import CustomizationIcon from '@/assets/icons/manage.svg';
import SectionIcon from '@/assets/icons/section.svg';
import { useRouter } from 'next/navigation';
interface SidebarProps {
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  onCustomizationClick: () => void;
}

const Sidebar = ({
  isExpanded,
  setIsExpanded,
  onCustomizationClick,
}: SidebarProps) => {
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');
  const sections = [
    { id: 'company-details', title: 'Company details' },
    { id: 'product-details', title: 'Product details' },
    { id: 'testimonials', title: 'Testimonials' },
    { id: 'about', title: 'About' },
    { id: 'location', title: 'Location' },
    { id: 'faq', title: 'FAQ' },
    { id: 'review', title: 'Review' },
  ];
  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };
  const router = useRouter();

  const handleSectionClick = (id: string) => {
    router.push(`${pathname}#${id}`, { scroll: false });
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={twMerge(
        !isHomepageEdit ? 'hidden' : 'relative flex',
        isExpanded ? 'bg-white' : 'bg-gray-100',
      )}
    >
      <div
        className={twMerge(
          'transition-all duration-300',
          isExpanded ? 'shadow-sm h-screen w-full' : 'w-0 overflow-hidden',
        )}
      >
        <Text
          style={TextStyle.BodyLgBold}
          className="pb-4 pl-4 pt-5 text-gray-900 hover:cursor-pointer"
          value="Global Settings"
        />

        <div
          className="flex items-center gap-3 border-t border-gray-150 bg-primary-200 py-3 pl-4 text-left hover:cursor-pointer"
          onClick={onCustomizationClick}
        >
          <CustomizationIcon />
          <Text
            style={TextStyle.BodyBaseSemibold}
            className="text-left text-gray-900"
            value="Customization"
          />
        </div>

        <div className="mt-6 w-full px-4">
          <Text
            style={TextStyle.BodyBaseSemibold}
            className="mb-4 text-gray-900 hover:cursor-pointer"
            value="Structure"
          />
          {sections.map((section, index) => (
            <div
              key={index}
              className="flex items-center gap-3 border-t border-gray-150 py-3"
              onClick={() => handleSectionClick(section.id)}
            >
              <SectionIcon />
              <Text
                style={TextStyle.BodySmSemibold}
                className="text-gray-700 hover:cursor-pointer"
                value={section.title}
              />
            </div>
          ))}
        </div>
      </div>

      {!isExpanded && (
        <div
          className="absolute right-[-30px] top-1/2 flex h-14 w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-br-md rounded-tr-md bg-primary-400 px-1 py-4"
          onClick={toggleSidebar}
        >
          <PreviousIcon />
        </div>
      )}

      {isExpanded && (
        <div
          className="absolute right-[-30px] top-1/2 flex h-14 w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-br-md rounded-tr-md bg-primary-400 px-1 py-4"
          onClick={toggleSidebar}
        >
          <NextIcon />
        </div>
      )}
    </div>
  );
};

export default Sidebar;
