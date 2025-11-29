'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface PaymentDetailsData {
  'Payment Method': string;
  Autopay: string;
  Rate: string;
  'Next Payment Charge': string;
  'Insurance Provider': string;
  Insurance: string;
  'Insurance Tire': string;
  Features: string[];
}

const paymentData: PaymentDetailsData = {
  'Payment Method': 'Visa ****8741',
  Autopay: '1st of month',
  Rate: '$150.00',
  'Next Payment Charge': '$120.00',
  'Insurance Provider': "Company's Insurance",
  Insurance: 'Lorem Ipsum',
  'Insurance Tire': '$5,000.00 Coverage / mo',
  Features: [
    'Feature 1',
    'Feature 2',
    'Feature 1',
    'Feature 2',
    'Feature 2',
    'Feature 2',
  ],
};

const fields = [
  'Payment Method',
  'Autopay',
  'Rate',
  'Next Payment Charge',
  'Insurance Provider',
  'Insurance',
  'Insurance Tire',
] as const;

const PaymentDetails: React.FC = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  return (
    <div
      className={twMerge(
        'grid w-full grid-cols-1 gap-4 bg-white p-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3',
        shadow,
      )}
      style={style}
    >
      {fields.map((key) => (
        <div key={key}>
          <Text
            style={TextStyle.BodyBaseMedium}
            className="break-normal text-gray-800"
            value={key}
          />
          <Text
            style={TextStyle.BodyBaseNormal}
            className={twMerge(
              'mt-1 text-gray-600',
              key === 'Next Payment Charge' ||
                key === 'Insurance Provider' ||
                key === 'Insurance Tire'
                ? 'break-normal'
                : 'text-nowrap',
            )}
            value={paymentData[key]}
          />
        </div>
      ))}

      <div>
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-nowrap text-gray-800"
          value="Features"
        />
        <div className="mt-1 flex flex-wrap">
          <Text
            style={TextStyle.BodyBaseNormal}
            className="mt-1 break-words text-gray-600"
            value={paymentData.Features.join(', ')}
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentDetails;
