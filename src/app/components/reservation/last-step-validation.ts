import * as Yup from 'yup';

export const fourthValidationSchema = Yup.object().shape({
  insuranceCompany: Yup.object().shape({
    value: Yup.string().required(),
    label: Yup.string().required(),
  }),
  insuranceType: Yup.string().required(),
  payment: Yup.object().shape({
    token: Yup.string(),
    cvvToken: Yup.string(),
    total: Yup.number().required(),
    method: Yup.string().required(),
    cardNumber: Yup.number(),
    expiry: Yup.number(),
    cvv: Yup.number(),
    holderName: Yup.string(),
    change: Yup.number(),
    checkNumber: Yup.number(),
    amount: Yup.number(),
    routineNumber: Yup.number(),
    accountNumber: Yup.number(),
  }),
});
