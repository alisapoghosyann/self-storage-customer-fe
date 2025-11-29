'use client';
import CompanyLogo from '@/assets/images/logo.png';
import Link from 'next/link';
import TelephoneIcon from '@/assets/icons/telephone.svg';
import MailIcon from '@/assets/icons/mail.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import ImageComponent from '@/app/reusable/image';
import { useDataStore } from '@/store/zustand/data';
import { usePathname } from 'next/navigation';
import { twMerge } from 'tailwind-merge';

const navigation = {
  services: [
    { name: 'Home', href: '/dashboard/home' },
    { name: 'About Us', href: '/dashboard/about' },
    { name: 'Contact Us', href: '/dashboard/contact' },
  ],
  legal: [
    { name: 'Terms of service', href: '#' },
    { name: 'Privacy policy', href: '#' },
    { name: 'License', href: '#' },
  ],
  contact: [
    { name: '730am@gmail.com', href: '#', icon: MailIcon },
    { name: '(456) 459-6543', href: '#', icon: TelephoneIcon },
  ],
};

const Footer = () => {
  const { facilityLogo, primaryColor, fontFamily } = useDataStore();
  const bgColor = { backgroundColor: primaryColor || 'gray' };
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');
  return (
    <footer
      className={twMerge(
        'bg-gray-500',
        !isHomepageEdit ? 'md:px-10 lg:px-24 2xl:px-48 3xl:px-96' : '',
        fontFamily,
      )}
      style={bgColor}
    >
      <div className="mx-auto max-w-7xl px-2 py-16 sm:py-10 lg:px-8 lg:py-32">
        <div className="ml-6 grid-cols-3 xl:grid xl:gap-8">
          <ImageComponent
            src={facilityLogo || CompanyLogo.src}
            alt="Company Logo"
            width={64}
            height={64}
            className="mb-4 h-full max-h-16 w-full max-w-16 hover:cursor-pointer"
          />
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div className="mt-10 md:mt-0">
                <Text
                  style={TextStyle.BodyLgNormal}
                  className="text-sm/6 font-semibold text-white"
                  value="Services"
                />
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.services.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm/6 text-white hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div className="mt-10 md:mt-0">
                <Text
                  style={TextStyle.BodyLgNormal}
                  className="text-sm/6 font-semibold text-white"
                  value="Legal"
                />
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.legal.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm/6 text-white hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div className="mt-10 md:mt-0">
                <Text
                  style={TextStyle.BodyLgNormal}
                  className="text-sm/6 font-semibold text-white"
                  value="Contacts"
                />
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.contact.map((item) => (
                    <li key={item.name} className="flex gap-3">
                      {item.icon && <item.icon />}
                      <Link
                        href={item.href}
                        className="text-sm/6 text-white hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
