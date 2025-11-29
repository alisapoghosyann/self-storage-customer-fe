import BackgroundImage from '@/assets/images/background.png';
import { IDataItem, IPackageUnitData } from '@/types/data-types/data';
import LocationIcon from '@/assets/icons/destination.svg';
import HoursIcon from '@/assets/icons/hours.svg';
import HomeIcon from '@/assets/icons/home.svg';
import SecurityIcon from '@/assets/icons/security.svg';
import ServiceIcon from '@/assets/icons/service.svg';
import { NavigationItem, SidebarItem, Tier } from '@/types/element-types/types';

export const ITEMS = [
  'Lorem ipsum dolor sit amet',
  'Consectetur adipiscing elit',
  'Sed do eiusmod tempor incididunt',
  'Ut labore et dolore magna aliqua',
  'Ut enim ad minim veniam',
];

export const DATA = [
  { header: '1992', body: 'Serving Queenbury since 1992' },
  { header: '7', body: 'Choose from 7 great Queensbury locations' },
  { header: '1-47', body: 'Conveniently located right off exit 18 of 1-47' },
  { header: '24/7', body: 'Access your self storage unit 24/7' },
];

export const LOCATIONOPTIONS = [
  { label: 'Location 1', value: 'location1' },
  { label: 'Location 2', value: 'location2' },
];

export const NAVIGATION: NavigationItem[] = [
  { name: 'Home', href: '/dashboard/homepage', current: true },
  {
    name: 'Locations',
    href: '/dashboard/location',
    current: false,
  },
  { name: 'About us', href: '/dashboard/about', current: false },
  { name: 'Contact Us', href: '/dashboard/contact', current: false },
];

export const CARDDATA = [
  {
    imageSrc: BackgroundImage,
    title: 'Northway Lane',
    address: '32 Northway Lane',
    paymentFrequency: 'monthly',
    price: '$100',
    size: '10x20',
  },
  {
    imageSrc: BackgroundImage,
    title: 'Northway Lane',
    address: '32 Northway Lane',
    paymentFrequency: 'monthly',
    price: '$100',
    size: '10x20',
  },
  {
    imageSrc: BackgroundImage,
    title: 'Northway Lane',
    address: '32 Northway Lane',
    paymentFrequency: 'monthly',
    price: '$100',
    size: '10x20',
  },
];

export const ACCORDIONDATA = [
  {
    id: 1,
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat.',
  },
  {
    id: 2,
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat.',
  },
  {
    id: 3,
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat.',
  },
  {
    id: 4,
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat.',
  },
  {
    id: 5,
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat.',
  },
];
export const CHOOSEUSDATA: IDataItem[] = [
  {
    Icon: SecurityIcon,
    title: 'Lorem ipsum',
    subtitle: 'Lorem ipsum dolor sit amet',
  },
  {
    Icon: LocationIcon,
    title: 'Lorem ipsum',
    subtitle: 'Lorem ipsum dolor sit amet',
  },
  {
    Icon: ServiceIcon,
    title: 'Lorem ipsum',
    subtitle: 'Lorem ipsum dolor sit amet',
  },
  {
    Icon: HoursIcon,
    title: 'Lorem ipsum',
    subtitle: 'Lorem ipsum dolor sit amet',
  },
  {
    Icon: HomeIcon,
    title: 'Lorem ipsum',
    subtitle: 'Lorem ipsum dolor sit amet',
  },
  {
    Icon: ServiceIcon,
    title: 'Lorem ipsum',
    subtitle: 'Lorem ipsum dolor sit amet',
  },
];

export const FREQUENCIES: {
  value: 'monthly';
  label: string;
  priceSuffix: string;
}[] = [{ value: 'monthly', label: 'Monthly', priceSuffix: '/month' }];

export const TIERS: Tier[] = [
  {
    name: 'Freelancer',
    id: 'tier-freelancer',
    href: '#',
    price: { monthly: '$19' },
    features: [
      '5 products',
      'Up to 1,000 subscribers',
      'Basic analytics',
      '48-hour support response time',
    ],
    mostPopular: false,
  },
  {
    name: 'Startup',
    id: 'tier-startup',
    href: '#',
    price: { monthly: '$29' },
    features: [
      '25 products',
      'Up to 10,000 subscribers',
      'Advanced analytics',
      '24-hour support response time',
      'Marketing automations',
    ],
    mostPopular: true,
  },
  {
    name: 'Enterprise',
    id: 'tier-enterprise',
    href: '#',
    price: { monthly: '$59' },
    features: [
      'Unlimited products',
      'Unlimited subscribers',
      'Advanced analytics',
      '1-hour, dedicated support response time',
      'Marketing automations',
      'Custom reporting tools',
    ],
    mostPopular: false,
  },
];

export const LISTITEMS = Array(6).fill('Lorem ipsum dolor sit ame');

export const SIDEBARMENU: SidebarItem[] = [
  {
    id: 1,
    title: 'Hero Section',
    content: '',
  },
  {
    id: 2,
    title: 'Section 1',
    content: '',
  },
  {
    id: 3,
    title: 'Section 2',
    content: '',
  },
];

export const SETTINGSMENU = [
  {
    id: 1,
    title: 'Global Settings',
    content: 'Customization',
  },
];
export const PACKAGEUNITDATA: IPackageUnitData[] = [
  { id: 1, text: 'Drive up' },
  { id: 2, text: 'Interior' },
  { id: 3, text: 'Climate control' },
  { id: 4, text: 'Drive up' },
  { id: 5, text: 'Interior' },
  { id: 6, text: 'Climate control' },
  { id: 7, text: 'Drive up' },
  { id: 8, text: 'Interior' },
  { id: 9, text: 'Climate control' },
];
