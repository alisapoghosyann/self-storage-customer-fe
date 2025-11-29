'use client';
import TextField from '@/app/elements/input/input';
import PhoneNumber from '@/app/reusable/phone-number/phone-number';
import { useFormContext } from 'react-hook-form';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import AddAddress from '@/app/reusable/address/address';
import { useDataStore } from '@/store/zustand/data';

const ContactForm = ({ index }: { index: number }) => {
  const methods = useFormContext();
  const { formState, setValue, trigger, register } = methods;

  const { borderRadius } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };
  const phoneNumbers = methods.watch('phoneNumbers') || [
    {
      phoneCountryCode: 1,
      phoneNumber: '',
      extension: null,
      SMSCapable: false,
    },
  ];
  const currentContact = `contact[${index}]`;
  const handlePhoneNumberChange = (value: IPhoneNumber[]) => {
    setValue('phoneNumbers', value);
  };
  return (
    <div className="flex flex-col gap-4">
      <TextField
        id="firstName"
        label="First Name"
        isRequired
        placeholder="First Name"
        style={style}
        {...register(`${currentContact}.firstName`)}
        error={
          Array.isArray(formState?.errors?.contact) &&
          formState?.errors.contact[index]?.firstName?.message
            ? formState?.errors.contact[index].firstName.message
            : undefined
        }
      />
      <TextField
        id="lastName"
        label="Last Name"
        isRequired
        placeholder="Last Name"
        style={style}
        {...register(`${currentContact}.lastName`)}
        error={
          Array.isArray(formState?.errors?.contact) &&
          formState?.errors.contact[index]?.lastName?.message
            ? formState?.errors.contact[index].lastName.message
            : undefined
        }
      />
      <TextField
        id="email"
        label="Email Address"
        placeholder="Email Address"
        isRequired
        style={style}
        {...register(`${currentContact}.email`)}
        error={
          Array.isArray(formState?.errors?.contact) &&
          formState?.errors.contact[index]?.email?.message
            ? formState?.errors.contact[index].email.message
            : undefined
        }
      />
      <PhoneNumber
        data={phoneNumbers}
        onChange={handlePhoneNumberChange}
        onTriger={() => trigger(`${currentContact}.phoneNumbers`)}
      />
      <AddAddress />
      <TextField
        id="note"
        label="Note"
        placeholder="Work, Employee, Mother, etc."
        style={style}
        {...register(`${currentContact}.note`)}
        error={
          Array.isArray(formState?.errors?.contact) &&
          formState?.errors.contact[index]?.note?.message
            ? formState?.errors.contact[index].note.message
            : undefined
        }
      />
      <TextField
        id="gateAccessContactCode"
        label="Gate Access Contact Code"
        placeholder="Gate Access Contact Code"
        style={style}
        {...register(`${currentContact}.gateAccessContactCode`)}
        error={
          Array.isArray(formState?.errors?.contact) &&
          formState?.errors.contact[index]?.gateAccessContactCode?.message
            ? formState?.errors.contact[index].gateAccessContactCode.message
            : undefined
        }
      />
    </div>
  );
};

export default ContactForm;
