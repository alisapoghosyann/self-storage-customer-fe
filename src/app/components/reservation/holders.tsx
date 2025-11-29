'use client';
import TextField from '@/app/elements/input/input';
import AccordionSection from '@/app/reusable/accordion/accordion';
import { useDataStore } from '@/store/zustand/data';
import { FormProvider, useForm } from 'react-hook-form';
const LienHolders = () => {
  const methods = useForm();
  const {
    formState: { errors },
  } = methods;

  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };

  return (
    <AccordionSection title="Lien Holders" style={style} className={shadow}>
      <div>
        <FormProvider {...methods}>
          <TextField
            {...methods.register('lienHolders')}
            placeholder="Lien Holder Name"
            id="lienHolders"
            label="Lien Holders"
            error={errors.lienHolders?.message as string}
            inputClassName="text-gray-900 font-medium"
            style={style}
          />
        </FormProvider>
      </div>
    </AccordionSection>
  );
};

export default LienHolders;
