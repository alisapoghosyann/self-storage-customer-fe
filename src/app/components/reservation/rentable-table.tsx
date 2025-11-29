import { Controller, useFormContext } from 'react-hook-form';
import TabSwitcher from '@/app/reusable/toggle/index';
import { Text, TextStyle } from '@/app/elements/typography/text';
import SelectWrapper from '@/app/elements/select';

const RentableTab = () => {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <div className="flex flex-col gap-1">
      <label className={'flex items-center gap-1'}>
        <Text
          style={TextStyle.BodySmMedium}
          value="Business Account"
          className="text-gray-600"
        />
        <span className="text-red-600">*</span>
      </label>
      <div className="mb-2 h-14 w-full">
        <Controller
          name="rentable"
          control={control}
          defaultValue={false}
          render={({ field }) => (
            <TabSwitcher
              tabs={['Yes', 'No']}
              period={field.value ? 'Yes' : 'No'}
              onClick={(value) => field.onChange(value === 'No')}
            />
          )}
        />
      </div>
      <Controller
        {...register('businessName')}
        control={control}
        render={({ field }) => (
          <SelectWrapper
            {...field}
            isClearable={false}
            closeMenuOnSelect={false}
            options={[]}
            placeholder="Business Name"
            borderRadius="rounded-xl"
            error={errors.businessName?.message as string}
          />
        )}
      />
    </div>
  );
};

export default RentableTab;
