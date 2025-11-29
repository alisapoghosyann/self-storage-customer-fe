'use client';
import TextField from '@/app/elements/input/input';
import SelectWrapper from '@/app/elements/select';
import ColorPicker from '@/app/reusable/colors';
import { Controller, FormProvider, useFormContext } from 'react-hook-form';
import SuffixFt from '@/app/elements/suffix-ft';
import { DataState, useDataStore } from '@/store/zustand/data';

const Content = () => {
  const methods = useFormContext();
  const { setTheme } = useDataStore();

  const fontFamilyData = [
    { value: '1', label: 'font-sans' },
    { value: '2', label: 'font-serif' },
    { value: '3', label: 'font-mono' },
  ];

  const shadowData = [
    { value: '1', label: 'shadow-2xs' },
    { value: '2', label: 'shadow-xs' },
    { value: '3', label: 'shadow-sm' },
    { value: '4', label: 'shadow-md' },
    { value: '5', label: 'shadow-lg' },
    { value: '6', label: 'shadow-xl' },
    { value: '7', label: 'shadow-2xl' },
    { value: '8', label: 'shadow-none' },
  ];

  const fontFamilyOptions = fontFamilyData.map(({ value, label }) => ({
    value,
    label: label.replace('font-', '').charAt(0).toUpperCase() + label.slice(6),
  }));
  const handleChangeStyle = (type: string, value: string) => {
    methods.setValue(type, value);
    setTheme(type as keyof DataState, value);
  };
  const shadowOptions = shadowData.map(({ value, label }) => ({
    value,
    label:
      label.replace('shadow-', '').charAt(0).toUpperCase() + label.slice(8),
  }));

  const shadow = methods.watch('shadow');
  const fontFamily = methods.watch('fontFamily');

  return (
    <FormProvider {...methods}>
      <Controller
        name="fontFamily"
        control={methods.control}
        render={({ field }) => (
          <SelectWrapper
            {...field}
            isClearable={false}
            closeMenuOnSelect={false}
            options={fontFamilyOptions}
            placeholder="Select font family"
            label="Font Family"
            onChange={(selectedOption) => {
              if (selectedOption && 'label' in selectedOption) {
                const fullFont = `font-${selectedOption.label.toLowerCase()}`;
                handleChangeStyle('fontFamily', fullFont);
                setTheme('fontFamily', fullFont);
              }
            }}
            value={
              fontFamilyOptions.find(
                (option) => `font-${option.label.toLowerCase()}` === fontFamily,
              ) || null
            }
            error={methods.formState.errors.fontFamily?.message as string}
          />
        )}
      />
      <TextField
        {...methods.register('borderRadius')}
        placeholder="Type border radius"
        id="borderRadius"
        label="Border Radius"
        type="number"
        min="0"
        max="50"
        inputClassName="rounded-xl"
        suffixIconClassName="right-12"
        onChange={(e) => {
          let value = Number(e.target.value);
          if (isNaN(value)) value = 0;
          value = Math.min(50, Math.max(0, value));
          handleChangeStyle('borderRadius', value.toString());
        }}
        suffixIcon={<SuffixFt content="px" />}
        error={methods.formState.errors.borderRadius?.message as string}
      />
      <ColorPicker
        register={methods.register}
        placeholder="#111111"
        id="borderColor"
        label="Border Color"
      />
      <TextField
        {...methods.register('borderWidth')}
        placeholder="Type border width"
        id="borderWidth"
        type="number"
        min="0"
        max="10"
        onChange={(e) => {
          let value = Number(e.target.value);

          if (isNaN(value)) value = 0;
          value = Math.min(10, Math.max(0, value));

          handleChangeStyle('borderWidth', value.toString());
        }}
        label="Border Width"
        inputClassName="rounded-xl"
        error={methods.formState.errors.borderWidth?.message as string}
      />
      <Controller
        name="shadow"
        control={methods.control}
        render={({ field }) => (
          <SelectWrapper
            {...field}
            isClearable={false}
            closeMenuOnSelect={false}
            options={shadowOptions}
            placeholder="Select shadow size"
            label="Shadow Size"
            onChange={(selectedOption) => {
              if (selectedOption && 'label' in selectedOption) {
                const fullShadow = `shadow-${selectedOption.label.toLowerCase()}`;
                handleChangeStyle('shadow', fullShadow);
                setTheme('shadow', fullShadow);
              }
            }}
            value={
              shadowOptions.find(
                (option) => `shadow-${option.label.toLowerCase()}` === shadow,
              ) || null
            }
            error={methods.formState.errors.shadow?.message as string}
          />
        )}
      />
    </FormProvider>
  );
};

export default Content;
