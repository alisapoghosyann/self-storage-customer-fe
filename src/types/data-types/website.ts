export interface WebsiteUpdateFormData {
  id?: number;
  facilityIds?: number[];
  url?: string;
  recipientEmail?: string;
  senderEmail?: string;
  faviconImage?: string | null;
  facilityLogo?: string | null;
  landingLogo?: string | null;
  fontFamily?: string;
  borderRadius?: number | null;
  borderWidth?: number | null;
  shadow?: string;
  borderColor?: string;
  primaryColor?: string;
  secondaryColor?: string;
  tertinaryColor?: string;
  isCompanyWebsite?: boolean;
}

export interface IFacilityPhoneNumber {
  id?: number;
  phoneCountryCode?: string;
  phoneNumber?: string;
  extension?: number | null;
  SMSCapable?: boolean;
}

export interface IFacilityAddress {
  city?: string;
  country?: string;
  id?: number;
  modelName?: string;
  postalCode?: string;
  state?: string;
  streetAddress?: string;
}
export interface WebsiteResponse extends WebsiteUpdateFormData {
  facilityWebsites: {
    id: number;
    facilityId: number;
    phoneNumbers: IFacilityPhoneNumber[];
    address: IFacilityAddress[];
    facility: {
      id: number;
      name: string;
    };
  }[];
  websiteId?: number;
}

export interface WebisteFormValues
  extends Omit<
    WebsiteUpdateFormData,
    'faviconImage' | 'facilityLogo' | 'landingLogo'
  > {
  faviconImage?: File[] | null;
  facilityLogo?: File[] | null;
  landingLogo?: File[] | null;
}
