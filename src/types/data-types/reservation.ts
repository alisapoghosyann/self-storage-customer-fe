import type { PhoneNumber } from './phone-number';

export interface IReservationFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumbers: PhoneNumber[];
  address: string;
  businessName: string;
}
export interface IPhoneNumber {
  id?: string;
  phoneNumber: string;
  extension?: string;
  SMSCapable?: boolean;
  phoneCountryCode: string;
  isPrimary?: boolean;
}

export type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumbers: {
    id?: number;
    phoneCountryCode?: number | null;
    phoneNumber?: string;
    extension?: number | null;
    SMSCapable?: boolean | null;
  }[];
  address: string;
  isBusinesAccount?: string;
  note?: string;
  gateAccessContactCode?: string;
  lienHolders: string;
  rentable: boolean;
  dateOfBirth: Date;
};

export type SecondFormValues = {
  contact:
    | {
        firstName: string;
        lastName: string;
        email: string;
        phoneNumbers: {
          id?: number;
          phoneCountryCode?: number | null;
          phoneNumber?: string;
          extension?: number | null;
          SMSCapable?: boolean | null;
        }[];
        address: string;
        note?: string;
        gateAccessContactCode?: string;
      }[]
    | undefined;
  lienHolders?: string;
  vehicle:
    | {
        make: string;
        model: string;
        vin?: string;
        licensePlateNumber?: string;
        licensePlateState?: string;
        description?: string;
      }[]
    | undefined;
};
export type Contact = {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumbers: string;
  address: string;
  note?: string;
  gateAccessContactCode?: string;
};
export type FourthStepValidation = {
  insuranceCompany: {
    value: string;
    label: string;
  };
  insuranceType: string;
  payment: {
    token?: string | undefined;
    cvvToken?: string | undefined;
    total: number;
    method: string;
    cardNumber?: number;
    expiry?: number;
    cvv?: number;
    holderName?: string;
    change?: number;
    checkNumber?: number;
    amount?: number;
    routineNumber?: number;
    accountNumber?: number;
  };
};

export interface IDataForVerefication {
  tenantId: string;
  verificationType: string;
  dateOfBirth?: Date | null;
  documents?: File[] | null;
  documentsToRemove?: number[] | null;
  isForNextStep: boolean;
}

export interface IResponseVereficationDocumentData {
  message: string;
  newDocumentData: {
    name?: string;
    documentSize?: number;
    id?: number;
  }[];
}
export type TypeVehicle = {
  make: string;
  model: string;
  vin: string;
  licensePlateNumber: string;
  licensePlateState: string;
  description: string;
};
export interface IStoredItemsDetails {
  rentalId?: number;
  lienHolders?: string;
  vehicle?: TypeVehicle[];
  storedItemsValid?: boolean;
}
