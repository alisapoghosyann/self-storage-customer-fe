'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import DownloandIcon from '@/assets/icons/download.svg';
import SignatureIcon from '@/assets/icons/signature.svg';
import { useDataStore } from '@/store/zustand/data';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface AdditionalInfoData {
  'Moved-in Date': string;
  'Rental Number': string;
  'Rental Agreement': string;
}

const additionalInfo: AdditionalInfoData = {
  'Moved-in Date': 'Aug 04, 2022',
  'Rental Number': '#117326',
  'Rental Agreement': '#54215',
};

const AdditionalInformation: React.FC = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  return (
    <div
      className={twMerge(
        'grid h-[90%] w-full grid-cols-1 gap-4 bg-white p-3 sm:h-[60%] sm:grid-cols-2 lg:h-[60%] lg:grid-cols-2 xl:h-[35%] xl:grid-cols-3',
        shadow,
      )}
      style={style}
    >
      <div className="h-full">
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-nowrap text-gray-800"
          value="Moved-in Date"
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="mt-1 text-nowrap text-gray-600"
          value={additionalInfo['Moved-in Date']}
        />
      </div>
      <div className="h-full">
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-nowrap text-gray-800"
          value="Rental Number"
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="mt-1 text-nowrap text-gray-600"
          value={additionalInfo['Rental Number']}
        />
      </div>
      <div className="h-full">
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-nowrap text-gray-800"
          value="Rental Agreement"
        />
        <div className="flex items-center">
          <Text
            style={TextStyle.BodyBaseNormal}
            className="mt-1 text-nowrap text-gray-600"
            value={additionalInfo['Rental Agreement']}
          />
          <div className="mx-3">
            <SignatureIcon />
          </div>
          <div className="cursor-pointer">
            <DownloandIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInformation;
