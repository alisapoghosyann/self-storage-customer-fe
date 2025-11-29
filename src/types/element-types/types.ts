export type DropdownItemType = {
  title: string;
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  className?: string;
};

export type NavigationItem = {
  name: string;
  href?: string;
  submenu?: { name: string; href?: string }[];
  current: boolean;
};

export type SidebarItem = {
  id: number;
  title: string;
  content: string;
};

export type Tier = {
  id: string;
  name: string;
  price: Record<string, string>;
  href: string;
  mostPopular?: boolean;
  features: string[];
};
