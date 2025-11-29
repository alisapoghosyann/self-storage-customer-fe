export interface IFacility {
  id: string | number;
  name: string;
}

export interface InsuranceTier {
  id: number;
  name: string;
  coverageAmount: number;
  coveragePercentage: number;
  premiumAmount: number;
}
export type Tier = {
  coverageAmount: string;
  premiumAmount: string;
};

export type InsuranceData = {
  facilityIds: number[];
  name: string;
  tiers: Tier[];
};
export interface Facility {
  id: number;
  name: string;
}

export interface InsurancePolicy {
  id: number;
  name: string;
  isActive: boolean;
  insuranceCompanyTiers: InsuranceTier[];
  facilityInsuranceCompanies: FacilityInsuranceCompany[];
  hasMoreFacilities: boolean;
}

export interface InsuranceResponse {
  data: InsurancePolicy[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: Record<string, string[]>;
}

export interface FacilityInsuranceCompany {
  isCompanyDefault: boolean;
  facility: IFacility;
}
