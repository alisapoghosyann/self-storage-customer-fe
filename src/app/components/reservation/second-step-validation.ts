import * as Yup from 'yup';

export const secondValidationSchema = Yup.object().shape({
  contact: Yup.array().of(
    Yup.object().shape({
      firstName: Yup.string()
        .trim()
        .matches(
          /^[A-Za-z\s]+$/,
          'First Name must only contain letters and spaces',
        )
        .required('First Name is required')
        .max(50, 'Must not exceed 50 characters'),

      lastName: Yup.string()
        .trim()
        .matches(
          /^[A-Za-z\s]+$/,
          'Last Name must only contain letters and spaces',
        )
        .required('Last Name is required')
        .max(50, 'Must not exceed 50 characters'),

      email: Yup.string()
        .email('Enter a valid email address')
        .required('Email is required'),

      phoneNumbers: Yup.array()
        .of(
          Yup.object().shape({
            id: Yup.number().optional(),
            phoneCountryCode: Yup.number().positive().integer().nullable(),
            phoneNumber: Yup.string()
              .required('Phone Number is required')
              .matches(
                /^\+1\s?\(\d{3}\)\s?\d{3}\s?-\s?\d{4}$/,
                'Enter a valid phone number in the format: +1 (XXX) XXX - XXXX',
              )
              .transform((value) => (value ? String(value) : ''))
              .max(19, 'Phone Number must be at most 18 characters'),
            extension: Yup.number()
              .nullable()
              .min(1, 'Extension must be at least 1')
              .integer(),
            SMSCapable: Yup.boolean().nullable(),
          }),
        )
        .min(1, 'At least one phone number is required')
        .required('Phone Number is required'),

      address: Yup.string()
        .required('Address is required')
        .max(255, 'Address must not exceed 255 characters'),

      note: Yup.string(),
      gateAccessContactCode: Yup.string(),
    }),
  ),
  lienHolders: Yup.string(),
  vehicle: Yup.array().of(
    Yup.object().shape({
      make: Yup.string().required('Make is required'),
      model: Yup.string().required('Model is required'),
      vin: Yup.string(),
      licensePlateNumber: Yup.string(),
      licensePlateState: Yup.string(),
      description: Yup.string(),
    }),
  ),
});
