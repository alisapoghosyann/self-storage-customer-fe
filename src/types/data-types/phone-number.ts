export type PhoneNumber = {
  id?: number;
  phoneCountryCode?: number | null;
  phoneNumber?: string;
  extension?: number | null;
  SMSCapable?: boolean | null;
};
