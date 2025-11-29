'use client';
import { useState } from 'react';
import StepForm from '@/app/reusable/step-form/stepForm';
import ProgressBar from './step';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  // Contact,
  FormValues,
  FourthStepValidation,
  // IDataForVerefication,
  // IPhoneNumber,
  // IStoredItemsDetails,
  SecondFormValues,
} from '@/types/data-types/reservation';
import { validationSchema } from './validation';
import { secondValidationSchema } from './second-step-validation';
import { fourthValidationSchema } from './last-step-validation';
import FirstStep from './first-step';
import SecondStep from './second-step';
import ThirdStep from './third-step';
import FourthStep from './fourth-step';
import Order from './order';
import ThirdOrder from './third-order';
import LastOrder from './last-order';
// import { useCreateTenant } from '@/api/tenant/create';
// import { useCheckTenantVerefication } from '@/api/tenant/verification';
// import { usePayment } from '@/api/payment';
// import { useCreateContact } from '@/api/tenant/contact';
// import { CreateContactRequest } from '@/types/data-types/tenant';
// import { useCreateRentalVehicle } from '@/api/rental/vehicle';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';

const ReservationPage = () => {
  const { fontFamily } = useDataStore();
  const methodsStep1 = useForm({
    mode: 'onBlur',
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      phoneNumbers: [
        {
          phoneCountryCode: 1,
          phoneNumber: '',
          extension: null,
          SMSCapable: false,
        },
      ],

      // addresses: [{ street: '', city: '', zip: '' }],
    },
  });
  const methodsStep2 = useForm({
    mode: 'onBlur',
    resolver: yupResolver<SecondFormValues>(secondValidationSchema),
  });
  const methodsStep4 = useForm({
    mode: 'onBlur',
    resolver: yupResolver<FourthStepValidation>(fourthValidationSchema),
  });
  const {
    formState: { errors, touchedFields },
  } = methodsStep1;

  const {
    formState: { errors: errorsStep2, touchedFields: touchedFields2 },
  } = methodsStep2;

  const {
    formState: { errors: errorsStep4, touchedFields: touchedFields4 },
  } = methodsStep4;

  // const { mutateAsync: createTenant } = useCreateTenant({
  //   isFromTenant: false,
  // });
  // const { mutateAsync: createContact } = useCreateContact();
  // const { mutateAsync: checkVerefication } = useCheckTenantVerefication();
  // const { mutateAsync: createRentalVehicle } = useCreateRentalVehicle();
  // const { mutateAsync: sendPayment } = usePayment();
  // const payment = methodsStep4.getValues('payment');

  // const handleNextTenant = async (isForNextStep = true) => {
  //   try {
  //     const phoneNumbers = (methodsStep1.getValues('phoneNumbers') ?? []).map(
  //       ({ ...phone }: IPhoneNumber) => ({
  //         ...phone,
  //         phoneCountryCode: String(phone.phoneCountryCode),
  //       }),
  //     );

  //     const data = {
  //       email: methodsStep1.getValues('email'),
  //       firstName: methodsStep1.getValues('firstName'),
  //       lastName: methodsStep1.getValues('lastName'),
  //       phoneNumbers,
  //       addresses: methodsStep1.getValues('addresses') || [],
  //       isBusiness: Boolean(methodsStep1.getValues('isBusiness')),
  //       business: methodsStep1.getValues('business') || {
  //         businessNameId: 0,
  //         name: '',
  //       },

  //       facilityId: Number(methodsStep1.getValues('facilityId')),
  //       isForNextStep,
  //     };
  //     await createTenant({ data, isForNextStep });
  //   } catch (error) {
  //     console.error('Error creating tenant:', error);
  //   }
  // };
  // const handleCreateOperations = async (
  //   contactData: CreateContactRequest,
  //   rentalData: IStoredItemsDetails,
  // ): Promise<void> => {
  //   try {
  //     const contacts = methodsStep2.getValues('contact');
  //     const contactData = contacts.map((contact: Contact, index: number) => ({
  //       email: methodsStep2.getValues(`contacts[${index}].email`),
  //       firstName: methodsStep2.getValues(`contacts[${index}].firstName`),
  //       lastName: methodsStep2.getValues(`contacts[${index}].lastName`),
  //       phoneNumbers: methodsStep2.getValues(`contacts[${index}].phoneNumbers`),
  //       address: methodsStep2.getValues(`contacts[${index}].address`),
  //       note: methodsStep2.getValues(`contacts[${index}].note`),
  //       gateAccessContactCode: methodsStep2.getValues(
  //         `contacts[${index}].gateAccessContactCode`,
  //       ),
  //     }));
  //     await createContact(contactData);
  //     await createRentalVehicle(rentalData);
  //   } catch (error) {
  //     console.error('Error in Create Operations:', error);
  //     throw error;
  //   }
  // };

  // const handleNextVerefication = async () => {
  //   try {
  //     const verificationData: IDataForVerefication = {
  //       verificationType: '',
  //       dateOfBirth: new Date(),
  //       documents: [],
  //       documentsToRemove: [],
  //       isForNextStep: true,
  //       tenantId: '',
  //     };

  //     const response = await checkVerefication(verificationData);
  //     console.log('Verification successful:', response);
  //   } catch (error) {
  //     console.error('Verification failed:', error);
  //   }
  // };
  // const handlePayment = async () => {
  //   sendPayment({
  //     amount: payment.total,
  //     token: payment.token,
  //     cvvToken: payment.cvvToken,
  //     cardNumber: payment.cardNumber?.toString(),
  //     paymentMethodType: payment.method,
  //     cardType: 'visa',
  //     maskedCardNumber: String(payment?.cardNumber)?.slice(-4),
  //     accountHolderName: payment.holderName,
  //     checkNumber: payment.checkNumber,
  //     bankAccountNumber: payment.accountNumber,
  //     routineNumber: payment.routineNumber,
  //     expiry: Number(String(payment?.expiry)?.replace('/', '')),
  //   });
  // };

  // const requestData = [
  //   handleNextTenant as () => Promise<void>,
  //   handleCreateOperations as () => Promise<void>,
  //   handleNextVerefication,
  //   handlePayment,
  // ];

  const [currentStep, setCurrentStep] = useState(0);
  const isFirstFormValid =
    !errors?.email &&
    !errors?.firstName &&
    !errors?.lastName &&
    !errors?.phoneNumbers &&
    !errors?.isBusinesAccount &&
    !errors?.address &&
    touchedFields?.email &&
    touchedFields?.firstName &&
    touchedFields?.lastName &&
    touchedFields?.address;

  const isContactFormValid =
    !Object.values(errorsStep2).length &&
    Array.isArray(touchedFields2?.contact) &&
    touchedFields2.contact.every(
      (contact, index) =>
        contact &&
        (contact.firstName ||
          contact.lastName ||
          contact.email ||
          contact.phoneNumbers ||
          contact.address ||
          contact.note ||
          contact.gateAccessContactCode) &&
        !errorsStep2?.contact?.[index],
    );

  const isLienHoldersValid = !errorsStep2?.lienHolders;

  const isVehicleFormValid =
    !Object.values(errorsStep2).length &&
    Array.isArray(touchedFields2?.vehicle) &&
    touchedFields2.vehicle.every(
      (vehicle, index) =>
        vehicle &&
        (vehicle.make ||
          vehicle.model ||
          vehicle.vin ||
          vehicle.licensePlateNumber ||
          vehicle.licensePlateState ||
          vehicle.description) &&
        !errorsStep2?.vehicle?.[index],
    );

  const isSecondformValid =
    isContactFormValid && isLienHoldersValid && isVehicleFormValid;
  const isThirdFormValid = !errors?.dateOfBirth;
  const isFourthFormValid =
    touchedFields4.insuranceCompany &&
    touchedFields4.insuranceType &&
    touchedFields4.payment &&
    !errorsStep4?.insuranceCompany &&
    !errorsStep4?.insuranceType &&
    !errorsStep4?.payment;
  const formData = [
    {
      formComponent: (
        <FormProvider {...methodsStep1}>
          <FirstStep />
        </FormProvider>
      ),
      secondFormComponent: <Order />,
      isFormValid: isFirstFormValid,
    },
    {
      formComponent: (
        <FormProvider {...methodsStep2}>
          <SecondStep />
        </FormProvider>
      ),
      secondFormComponent: <Order />,
      isFormValid: isSecondformValid,
    },
    {
      formComponent: (
        <FormProvider {...methodsStep1}>
          <ThirdStep />
        </FormProvider>
      ),
      secondFormComponent: <ThirdOrder />,
      isFormValid: isThirdFormValid,
    },
    {
      formComponent: (
        <FormProvider {...methodsStep4}>
          <FourthStep />
        </FormProvider>
      ),
      secondFormComponent: (
        <FormProvider {...methodsStep4}>
          <LastOrder />
        </FormProvider>
      ),
      isFormValid: isFourthFormValid,
    },
  ];

  const handleStepChange = (step: number) => {
    if (step <= currentStep || formData[currentStep]?.isFormValid) {
      setCurrentStep(step);
    }
  };
  return (
    <div
      className={twMerge(
        'flex w-full flex-col items-center justify-center bg-gray-100 px-5 pb-16 pt-32 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96',
        fontFamily,
      )}
    >
      <div className="mx-auto w-full max-w-screen-3xl">
        <ProgressBar
          currentStep={currentStep}
          setCurrentStep={handleStepChange}
          formData={formData}
        />

        <StepForm
          data={formData}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          // requestData={requestData}
          requestData={[]}
        />
      </div>
    </div>
  );
};

export default ReservationPage;
