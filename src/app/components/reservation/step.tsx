import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';

interface ProgressBarProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  formData: { isFormValid: boolean | undefined }[];
}
const ProgressBar = ({
  currentStep,
  setCurrentStep,
  formData,
}: ProgressBarProps) => {
  const steps = [
    {
      id: 'Step 1',
      name: 'Tenant Details',
      isValid: formData[0]?.isFormValid,
      status:
        currentStep === 0
          ? 'current'
          : currentStep > 0
            ? 'complete'
            : 'upcoming',
    },
    {
      id: 'Step 2',
      name: 'Additional Information',
      isValid: formData[1]?.isFormValid,
      status:
        currentStep === 1
          ? 'current'
          : currentStep > 1
            ? 'complete'
            : 'upcoming',
    },
    {
      id: 'Step 3',
      name: 'Tenant Verification',
      isValid: formData[2]?.isFormValid,
      status:
        currentStep === 2
          ? 'current'
          : currentStep > 2
            ? 'complete'
            : 'upcoming',
    },
    {
      id: 'Step 4',
      name: 'Payment',
      isValid: formData[3]?.isFormValid,
      status:
        currentStep === 3
          ? 'current'
          : currentStep > 3
            ? 'complete'
            : 'upcoming',
    },
  ];
  const handleStepClick = (index: number) => {
    if (index === 0 || formData[index - 1]?.isFormValid) {
      setCurrentStep(index);
    }
  };
  const { primaryColor } = useDataStore();

  const borderStyle = {
    borderColor: primaryColor || 'gray',
  };

  return (
    <nav aria-label="Progress" className="mb-8">
      <ol role="list" className="flex space-x-8 space-y-0">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className={`w-full md:flex-1 ${index > 1 ? 'hidden md:block' : ''}`}
          >
            {step.status === 'complete' ||
            (step.status === 'current' && step.isValid) ? (
              <a
                href="#"
                onClick={() => handleStepClick(index)}
                className="group flex flex-col border-t-4 pb-0 pl-0 pt-4"
                style={borderStyle}
              >
                <Text
                  style={TextStyle.BodyXsMedium}
                  className="text-gray-700"
                  value={step.id}
                />
                <Text
                  style={TextStyle.BodySmMedium}
                  className="text-gray-850"
                  value={step.name}
                />
              </a>
            ) : step.status === 'current' ? (
              <a
                href="#"
                aria-current="step"
                onClick={() => handleStepClick(index)}
                className="flex flex-col border-t-4 pb-0 pl-0 pt-4"
                style={borderStyle}
              >
                <Text
                  style={TextStyle.BodyXsMedium}
                  className="text-gray-700"
                  value={step.id}
                />

                <Text
                  style={TextStyle.BodySmMedium}
                  className="text-nowrap text-gray-850"
                  value={step.name}
                />
              </a>
            ) : (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="group flex cursor-not-allowed flex-col border-t-4 border-gray-275 py-2 pl-4 opacity-50 hover:border-gray-300 md:pb-0 md:pl-0 md:pt-4"
              >
                <Text
                  style={TextStyle.BodyXsMedium}
                  className="text-gray-700"
                  value={step.id}
                />
                <Text
                  style={TextStyle.BodySmMedium}
                  className="text-nowrap text-gray-850"
                  value={step.name}
                />
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default ProgressBar;
