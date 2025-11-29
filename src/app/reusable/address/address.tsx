'use client';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import { useState } from 'react';
import { FieldError, useForm } from 'react-hook-form';
import TrashIcon from '@/assets/icons/trash.svg';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';
const AddAddress = () => {
  const [addressCount, setAddressCount] = useState(1);
  const methods = useForm();

  const { borderRadius, primaryColor } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };

  const {
    formState: { errors },
  } = methods;

  const addAddressField = () => {
    setAddressCount((prevCount) => prevCount + 1);
  };

  const handleDeleteField = () => {
    if (addressCount > 1) {
      setAddressCount((prevCount) => prevCount - 1);
    }
  };

  return (
    <div>
      {[...Array(addressCount)].map((_, index) => (
        <div key={index} className="mb-3 flex w-full items-center gap-3">
          <TextField
            {...methods.register(`address${index + 1}`)}
            placeholder="Address"
            id={`address${index + 1}`}
            label={`Address ${index + 1}`}
            isRequired
            error={
              errors[`address${index + 1}`]
                ? (errors[`address${index + 1}`] as FieldError).message
                : undefined
            }
            inputClassName="text-gray-900 font-medium"
            style={radius}
          />

          {index > 0 && (
            <TrashIcon
              className={twMerge(
                'h-6 w-6 hover:cursor-pointer',
                errors[`address${index + 1}`] ? 'mb-4' : 'mt-6',
              )}
              onClick={() => handleDeleteField()}
            />
          )}
        </div>
      ))}

      <Button
        type="button"
        onClick={addAddressField}
        style={styleForSecondaryButton}
        className="mb-1 mt-2 h-12 w-full border bg-white px-8 py-3 text-sm/[22.4px] font-medium"
      >
        Add Address
      </Button>
    </div>
  );
};

export default AddAddress;
