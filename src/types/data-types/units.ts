export interface UnitDimensions {
  id: number;
  x: number;
  y: number;
  z: number;
}

export interface PricingGroup {
  id: number;
  name: string;
  basePrice: string; // assuming it's a string as seen in your example
  pricing: Pricing[];
}

export interface Pricing {
  price?: number;
  currency?: string;
  pricingPeriod?: string;
  pricingPlatform?: string;
}

export interface FacilityInfo {
  id: number;
  name: string;
  facilityLogoImageUrl: string;
  landingPageImageUrl: string;
  declineInsurance: boolean;
  externalInsurance: boolean;
}

export interface FilterData {
  id: number;
  filterId: number;
  optionId: number;
  unitId: number;
  filter: Filter;
  selectedOptions: FilterOption[];
}

export interface Filter {
  id: number;
  name: string;
  allowMultipleChoice: boolean | null;
  isRequired: boolean;
  filterOptions: FilterOption[];
}

export interface FilterOption {
  id: number;
  name: string;
  filterId: number;
}

export interface UnitData {
  id: number;
  name: string;
  facilityId: number;
  unitDimensionsId: number;
  pricingGroupId: number;
  rentable: boolean;
  rentableReason: string;
  doorWidth: number;
  doorHeight: number;
  createdAt: string;
  unitDimensions: UnitDimensions;
  pricingGroup: PricingGroup;
  facility: FacilityInfo;
  filters: FilterData[];
}

export interface Facility {
  id: number;
  name: string;
}

export interface UnitsResponse {
  data: UnitData[];
  total: number;
  currentPage: number;
  totalPages: number;
  filtersData: { id: number; name: string }[];
  facilityList: Facility[];
}
