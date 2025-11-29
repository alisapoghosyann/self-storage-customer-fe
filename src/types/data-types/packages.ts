export interface PackagesResponse {
  data: UnitPackage[];
  facilityList: Facility[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export interface UnitPackage {
  id: number;
  name: string;
  packageImage: string | null;
  facilityId: number;
  unitDimensionId: number;
  createdAt: string;
  unitDimension: UnitDimension;
  facility: Facility;
  packageTypes: PackageType[];
}

export interface UnitDimension {
  id: number;
  x: number;
  y: number;
  z: number;
}

export interface Facility {
  id: number;
  name: string;
}

export interface PackageType {
  id: number;
  name: string;
  exampleUnitId: number;
  unitPackageId: number;
  exampleUnit: ExampleUnit;
  units: UnitInPackage[];
}

export interface ExampleUnit {
  id: number;
  name: string;
  facilityId: number;
  pricingGroupId: number;
  rentable: boolean;
  rentableReason: string;
  doorWidth: number;
  doorHeight: number;
  unitDimensionsId: number;
  pricingGroup: PricingGroup;
  filters: Filter[];
}

export interface Filter {
  filter: { id: number; name: string };
  option: {
    id: number;
    name: string;
    filterId: number;
  };
}

export interface PricingGroup {
  id: number;
  name: string;
  basePrice: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  pricing: Pricing[];
}

export interface Pricing {
  id: number;
  price: string;
  currency: string;
  pricingPeriod: 'Monthly' | 'Annual';
  pricingPlatform: 'Store' | 'Web';
  pricingGroupId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface UnitInPackage {
  id: number;
  unitId: number;
  packageTypeId: number;
}
