export interface Address {
  id: number;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  modelName: string;
  modelId: number;
}
export interface PhoneNumber {
  phoneNumber: string;
  extension: string;
  SMSCapable: boolean;
  phoneCountryCode: string;
  isPrimary: boolean;
}

export interface AddressTenant {
  country: string;
  state: string;
  city: string;
  streetAddress: string;
  postalCode: string;
}

export interface Business {
  businessNameId: number;
  name: string;
}

export interface RegisterTenantRequest {
  email: string;
  firstName: string | undefined;
  lastName: string | undefined;
  password: string | undefined;
  passwordConfirm?: string | undefined;
  phoneNumbers: PhoneNumber[];
  addresses: AddressTenant[];
  isBusiness: boolean;
  business: Business;
  facilityId: number;
  isForNextStep: boolean;
}

export interface CreateCompanyIdTenantResponse {
  message: string;
}

export interface ResetTenantPasswordRequest {
  email: string;
  facilityId: number;
  password: string;
}

export interface VerifyTenantRequest {
  email: string;
  facilityId: number;
  otp: number;
}

export interface CreateTenantRequest {
  data: {
    email?: string;
    firstName?: string;
    lastName?: string;
    phoneNumbers?: {
      phoneCountryCode?: string;
      phoneNumber?: string;
      SMSCapable?: boolean | null;
      extension?: number | null;
      isPrimary?: boolean | null;
    }[];
    addresses?: AddressErrors[];
    isBusiness?: boolean;
    business?: {
      name?: string;
      businessNameId?: string;
    };
    facilityId?: string | number;
  };
  tenantId?: string;
  rentalId?: string;
  isForNextStep?: boolean;
  isFromTenant?: boolean;
}

export interface CreateTenantRequest {
  data: {
    email?: string;
    firstName?: string;
    lastName?: string;
    phoneNumbers?: {
      phoneCountryCode?: string;
      phoneNumber?: string;
      SMSCapable?: boolean | null;
      extension?: number | null;
      isPrimary?: boolean | null;
    }[];
    addresses?: AddressErrors[];
    isBusiness?: boolean;
    business?: {
      name?: string;
      businessNameId?: string;
    };
    facilityId?: string | number;
  };
  tenantId?: string;
  rentalId?: string;
  isForNextStep?: boolean;
  isFromTenant?: boolean;
}

export interface IContact {
  email?: string;
  firstName: string;
  lastName: string;
  phoneNumbers?: { phoneNumber: string }[];
  addresses?: { streetAddress: string }[];
  allowAccess?: boolean;
  note?: string;
  accessCode?: string;
}

export interface ForgotPasswordRequest {
  email: string;
  facilityId: number;
}

export interface CreateContactRequest {
  data: IContact;
  rentalId: string;
  isForNextStep: boolean;
}
