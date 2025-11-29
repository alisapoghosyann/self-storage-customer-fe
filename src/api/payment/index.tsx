import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PAYMENT } from './path';
import { IPaymentRequest } from '@/types/data-types/query';
export interface PaymentResponse {
  status: string;
}

const sendPayment = async ({
  amount,
  token,
  cvvToken,
  cardNumber,
  paymentMethodType,
  cardType,
  maskedCardNumber,
  accountHolderName,
  checkNumber,
  bankAccountNumber,
  routineNumber,
  expiry,
}: IPaymentRequest): Promise<PaymentResponse> => {
  const result: PaymentResponse = await API.post(`${PATH_PAYMENT}/1/1`, {
    amount,
    token,
    cvvToken,
    cardNumber,
    paymentMethodType,
    cardType,
    maskedCardNumber,
    accountHolderName,
    checkNumber,
    bankAccountNumber,
    routineNumber,
    expiry,
  });
  return result;
};

const usePayment = () => {
  return useMutation({
    mutationKey: [PATH_PAYMENT],
    mutationFn: sendPayment,
  });
};

export { usePayment };
