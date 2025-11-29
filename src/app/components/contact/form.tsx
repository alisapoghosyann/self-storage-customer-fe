'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '../../elements/button/button';
import TextField from '@/app/elements/input/input';
const SelectField = dynamic(() => import('@/app/elements/select/select'), {
  ssr: false,
});
import { useForm } from 'react-hook-form';
import dynamic from 'next/dynamic';
import { LOCATIONOPTIONS } from '@/constants/data';
import { useDataStore } from '@/store/zustand/data';

const Form = () => {
  const { borderRadius, primaryColor } = useDataStore();
  const { control } = useForm();

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForInput = {
    ...radius,
  };

  return (
    <form>
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-6">
        <div className="sm:col-span-3">
          <TextField
            placeholder="Enter your first name"
            id="firstName"
            label="First name"
            maxLength={50}
            style={styleForInput}
          />
        </div>
        <div className="sm:col-span-3">
          <TextField
            placeholder="Enter your last name"
            id="firstName"
            label="Last name"
            maxLength={50}
            style={styleForInput}
          />
        </div>

        <div className="sm:col-span-3">
          <TextField
            placeholder="Enter your phone number"
            id="phoneNumber"
            label="Phone number"
            maxLength={18}
            style={styleForInput}
          />
        </div>

        <div className="sm:col-span-3">
          <TextField
            placeholder="Enter email address"
            id="email"
            label="Email"
            style={styleForInput}
          />
        </div>

        <div className="sm:col-span-3">
          <SelectField
            control={control}
            label="Select a location"
            name="location"
            placeholder="Location"
            options={LOCATIONOPTIONS}
            isLoading={false}
          />
        </div>

        <div className="sm:col-span-3">
          <SelectField
            control={control}
            label="Select unit size"
            name="UnitSize"
            placeholder="Unit Size"
            options={LOCATIONOPTIONS}
            isLoading={false}
          />
        </div>

        <div className="col-span-full">
          <TextField
            id="date"
            label="Date needed"
            type="date"
            style={styleForInput}
          />
        </div>
        <div className="col-span-full">
          <SelectField
            control={control}
            label="Why are you contacting us?"
            name="UnitRates"
            placeholder="Unit Rates"
            options={LOCATIONOPTIONS}
            isLoading={false}
          />
        </div>
        <div className="col-span-full">
          <TextField
            id="description"
            label="Detailed Description"
            placeholder="Enter detailed description"
            isTextarea={true}
            maxLength={250}
            style={styleForInput}
          />
        </div>
      </div>

      <Button type="button" className="mt-11" style={buttonStyle}>
        <Text
          style={TextStyle.BodySmNormal}
          className="text-nowrap text-white"
          value="Request Quote"
        />
      </Button>
    </form>
  );
};

export default Form;
