import { Text, TextStyle } from '@/app/elements/typography/text';
import AccordionSection from '@/app/reusable/accordion/accordion';
import SelectDate from '@/app/elements/date/date';
import { useFormContext } from 'react-hook-form';
import Link from 'next/link';
import { useDataStore } from '@/store/zustand/data';

const ThirdStep = () => {
  const methods = useFormContext();
  const { setValue, watch } = methods;
  const handleDateChange = (date: Date | null) => {
    setValue('dateOfBirth', date);
  };
  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };

  return (
    <div className="flex w-full flex-col gap-7 md:gap-8 xl:flex-row">
      <div className="flex w-full flex-col items-end gap-3">
        <AccordionSection
          title="Identity Verification"
          style={style}
          className={shadow}
        >
          <div className="flex flex-col gap-4">
            <SelectDate
              id="dateOfBirth"
              isRequired={true}
              date={watch('dateOfBirth')}
              placeholder="Date of Birth"
              label="Date of Birth"
              onChange={handleDateChange}
            />
            <Link href="#">
              <Text
                style={TextStyle.BodySmSemibold}
                className="text-gray-700"
                value="https://verificationlink.com/abcdefjhigklmnopqrstuvwxyz123456789101112"
              />
            </Link>
          </div>
        </AccordionSection>
      </div>
    </div>
  );
};

export default ThirdStep;
