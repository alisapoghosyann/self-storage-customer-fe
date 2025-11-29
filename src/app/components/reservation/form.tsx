import TextField from '@/app/elements/input/input';
import PhoneNumber from '@/app/reusable/phone-number/phone-number';
import { Controller, useFormContext } from 'react-hook-form';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { Text, TextStyle } from '@/app/elements/typography/text';
import SelectWrapper from '@/app/elements/select';
import TabSwitcher from '@/app/reusable/toggle';
import { useDataStore } from '@/store/zustand/data';

const Form = () => {
  const methods = useFormContext();
  const { borderRadius } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForInput = {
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
  const { register, control } = methods;
  const handlePhoneNumberChange = (value: IPhoneNumber[]) => {
    methods.setValue('phoneNumbers', value);
  };
  const data = {
    businessNames: [
      { id: 1, businessName: 'Tech Innovators' },
      { id: 2, businessName: 'Green Solutions' },
      { id: 3, businessName: 'Creative Designs' },
      { id: 4, businessName: 'Foodies Paradise' },
    ],
  };
  const isBusinesAccount: boolean = !!methods.watch('isBusinesAccount');
  const businessNameOptions = data?.businessNames?.map((item) => ({
    label: item.businessName,
    value: item.id,
  }));

  return (
    <div className="flex flex-col gap-4">
      <Controller
        name="email"
        control={methods.control}
        render={({ field }) => (
          <TextField
            id="email"
            {...field}
            value={field.value || ''}
            isRequired
            label="Email Address"
            placeholder="Email Address"
            style={styleForInput}
            onChange={(e) => {
              field.onChange(e);
            }}
            error={methods?.formState?.errors.email?.message as string}
          />
        )}
      />

      <div className="grid grid-cols-2 gap-4">
        <TextField
          {...methods.register('firstName')}
          placeholder="First Name"
          id="firstName"
          label="First Name"
          isRequired
          error={methods?.formState?.errors.firstName?.message as string}
          inputClassName="text-gray-900 font-medium"
          style={styleForInput}
        />

        <TextField
          {...methods.register('lastName')}
          placeholder="Last Name"
          id="lastName"
          label="Last Name"
          isRequired
          error={methods?.formState?.errors.lastName?.message as string}
          inputClassName="text-gray-900 font-medium "
          style={styleForInput}
        />
      </div>

      <PhoneNumber
        data={phoneNumbers}
        onChange={handlePhoneNumberChange}
        onTriger={() => methods.trigger('phoneNumbers')}
      />
      <div>
        <label className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value="Business Account"
            className="text-gray-600"
          />
          <span className="text-red-600">*</span>
        </label>
        <div className="mb-2.5 h-[52px]">
          <Controller
            {...register('isBusinesAccount')}
            defaultValue={businessNameOptions?.[0] ?? null}
            control={control}
            render={({ field }) => (
              <TabSwitcher
                tabs={['Yes', 'No']}
                period={field.value ? 'Yes' : 'No'}
                onClick={(value) => field.onChange(value === 'Yes')}
              />
            )}
          />
        </div>
        {!!isBusinesAccount && (
          <Controller
            {...register('businessName')}
            render={({ field }) => {
              return (
                <SelectWrapper
                  {...field}
                  isClearable={false}
                  hideSelectedOptions={false}
                  options={businessNameOptions}
                  controlClassname="py-0 !min-h-[56.18px] bg-white"
                  borderRadius={radius.borderRadius}
                  placeholder="Business Name"
                  error={
                    methods.formState.errors.businessName?.message as string
                  }
                />
              );
            }}
          />
        )}
      </div>
      <TextField
        {...methods.register('address')}
        placeholder="Address"
        id="address"
        label="Address"
        isRequired
        error={methods?.formState?.errors.address?.message as string}
        inputClassName="text-gray-900 font-medium"
        style={styleForInput}
      />
    </div>
  );
};

export default Form;
