'use client';
import { useDataStore } from '@/store/zustand/data';
import Form from './form';
import AccordionSection from '@/app/reusable/accordion/accordion';

const FirstStep = () => {
  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };
  return (
    <div className="flex w-full flex-col gap-7 md:gap-8 xl:flex-row">
      <div className="flex w-full flex-col items-end gap-6">
        <AccordionSection
          title="Tenant Details"
          style={style}
          className={shadow}
        >
          <Form />
        </AccordionSection>
      </div>
    </div>
  );
};

export default FirstStep;
