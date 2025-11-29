export interface ISearchQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  facility: string | string[];
}

export interface IFacilitySearchQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  isAll?: boolean;
}

export interface IPermissionSearchQuery {
  page: number;
  pageSize: number;
  search?: string;
}

export interface IUnitSizeSearchQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  facility?: string | string[];
  isAll?: boolean;
}

export interface IPaymentRequest {
  amount: number;
  token: string | undefined;
  cvvToken?: string | undefined;
  cardNumber?: string;
  paymentMethodType: string;
  cardType?: string;
  maskedCardNumber?: string;
  accountHolderName?: string;
  checkNumber?: number;
  bankAccountNumber?: number;
  routineNumber?: number;
  expiry?: number;
  cvv?: number;
}
