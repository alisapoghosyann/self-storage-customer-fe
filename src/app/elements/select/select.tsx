import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import SelectWrapper from './index';
import { GroupBase, OptionsOrGroups } from 'react-select';
import {
  FetchNextPageOptions,
  InfiniteData,
  InfiniteQueryObserverResult,
} from '@tanstack/react-query';
import { useDataStore } from '@/store/zustand/data';
export const commonSelectProps = {
  hideSelectedOptions: true,
  isClearable: false,
  closeMenuOnSelect: false,
  controlClassname:
    'py-3 px-5 !min-h-[56.18px] bg-white border !border-gray-250',
};

interface SelectFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  options: OptionsOrGroups<object, GroupBase<object>> | undefined;
  isLoading: boolean;
  error?: string;
  isRequired?: boolean;
  isClearable?: boolean;
  closeMenuOnSelect?: boolean;
  controlClassname?: string;
  loadMore?: (
    options?: FetchNextPageOptions,
  ) => Promise<
    InfiniteQueryObserverResult<InfiniteData<unknown, unknown>, Error>
  >;
  hasMore?: boolean;
}

const SelectField = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  options,
  isLoading,
  isClearable,
  closeMenuOnSelect,
  loadMore,
  hasMore,
  error,
}: SelectFieldProps<T>) => {
  const { borderRadius } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const enhancedOptions = options ? [...options] : [];
  const handleScroll = () => {
    if (hasMore && loadMore) {
      loadMore();
    }
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <SelectWrapper
          {...field}
          {...commonSelectProps}
          isClearable={isClearable}
          closeMenuOnSelect={closeMenuOnSelect}
          placeholder={placeholder}
          label={label}
          isLoading={isLoading}
          options={enhancedOptions}
          error={error}
          borderRadius={radius.borderRadius}
          onMenuScrollToBottom={handleScroll}
        />
      )}
    />
  );
};

export default SelectField;
