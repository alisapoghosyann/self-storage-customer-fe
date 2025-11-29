'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Slide from './slider';
import Button from '@/app/elements/button/button';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';

const Testimonials = () => {
  const { borderRadius, shadow, primaryColor, borderColor, borderWidth } =
    useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    backgroundColor: primaryColor || 'gray',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };

  return (
    <div className="flex w-full max-w-screen-3xl flex-col items-center gap-6">
      <div className="flex w-full max-w-[729px] flex-col items-center gap-4">
        <Text
          style={TextStyle.Header2}
          className="text-center text-gray-900"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="text-center text-gray-700"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
      </div>
      <div className={twMerge('w-full !bg-white p-6', shadow)} style={style}>
        <div className="grid h-full w-full grid-cols-1 items-center gap-8 overflow-hidden lg:grid-cols-[auto_1fr]">
          <div className="flex w-full flex-col items-center gap-4 lg:max-w-[413px] lg:items-start">
            <Text
              style={TextStyle.Body2xlBold}
              className="text-center text-gray-900"
              value="Your Content Goes Here"
            />
            <Text
              style={TextStyle.BodyLgNormal}
              className="text-center text-gray-600 lg:text-left"
              value="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
            />
          </div>
          <div className="h-full w-full overflow-y-auto">
            <Slide />
          </div>
        </div>
      </div>

      <Button
        variant="primary"
        type="button"
        className="mt-4"
        style={buttonStyle}
      >
        <Text
          style={TextStyle.BodySmNormal}
          className="text-nowrap text-white"
          value="View strorage options"
        />
      </Button>
    </div>
  );
};

export default Testimonials;
