import { ReactNode } from 'react';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';

interface FormStep {
  formComponent: ReactNode;
  secondFormComponent: ReactNode;
  isFormValid: boolean | undefined;
}

interface StepFormProps {
  data: FormStep[];
  currentStep: number;
  setCurrentStep: (step: number) => void;
  requestData: (() => Promise<void>)[];
}

const StepForm = ({
  data,
  currentStep,
  setCurrentStep,
  requestData,
}: StepFormProps) => {
  const { borderRadius, primaryColor } = useDataStore();

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };

  const currentForm = data[currentStep];
  if (!currentForm) {
    return null;
  }
  const handleNext = async () => {
    if (requestData[currentStep]) {
      await requestData[currentStep]();
    }
    setCurrentStep(currentStep + 1);
  };

  return (
    <div className="flex w-full flex-col gap-7 md:gap-8 xl:flex-row">
      <div className="flex w-full flex-col items-end gap-6">
        {currentForm.formComponent}
        <Button
          type="button"
          className="px-12 py-3"
          style={buttonStyle}
          disabled={!currentForm.isFormValid}
          onClick={handleNext}
        >
          <Text
            style={TextStyle.BodySmNormal}
            className="text-white"
            value="Next"
          />
        </Button>
      </div>

      <div className="flex w-full flex-col gap-4 xl:max-w-[426px]">
        {currentForm.secondFormComponent}
      </div>
    </div>
  );
};

export default StepForm;
