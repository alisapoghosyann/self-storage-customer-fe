'use client';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '../typography/text';
import Select, { Props as SelectProps } from 'react-select';
import { useId } from 'react';
interface ExtendedSelectProps<T> extends SelectProps<T> {
  id?: string;
  label?: string;
  borderRadius?: string;
  error?: string;
  errorClassName?: string;
  controlClassname?: string;
  classNames?: {
    multiValue?: () => string;
    [key: string]: (() => string) | undefined;
  };
}

const SelectWrapper = <T,>(props: ExtendedSelectProps<T>) => {
  const {
    label,
    id,
    borderRadius,
    error,
    controlClassname,
    errorClassName,
    ...rest
  } = props;

  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <label htmlFor={id} className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className="text-gray-700"
          />
        </label>
      )}
      <Select
        instanceId={useId()}
        {...rest}
        id={id}
        components={{
          IndicatorSeparator: () => null,
          ...rest.components,
        }}
        unstyled
        styles={{
          control: (baseStyles) => ({
            ...baseStyles,
            borderRadius: borderRadius,
          }),
          menu: (baseStyles) => ({
            ...baseStyles,
            borderRadius: borderRadius,
          }),
        }}
        classNames={{
          menu: () =>
            twMerge(
              'flex cursor-pointer mt-2 transition bg-white gap-2 z-[100000000000]',
            ),
          option: () =>
            'hover:bg-primary-50  py-3 px-4 text-gray-500 text-sm/[22.4px] font-medium !cursor-pointer',
          menuList: () => 'w-full',
          control: () =>
            twMerge(
              'border bg-white py-3 px-4 rounded-xl text-gray-400 text-base/[25.6px] font-normal',
              controlClassname ?? '',
              error ? 'border-red-600' : 'border-gray-250 ',
            ),
          placeholder: () => 'text-gray-400 text-base/[25.6px] font-normal',
        }}
      />
      {error && (
        <div className={twMerge(errorClassName)}>
          <Text
            style={TextStyle.BodyXlSemiBold}
            value={error}
            className="text-red-600"
          />
        </div>
      )}
    </div>
  );
};

export default SelectWrapper;
