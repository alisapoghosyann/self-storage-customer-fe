'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import React, { useState } from 'react';
import UnitDetails from './unit-details';
import PaymentDetails from './Payment-Details';
import AdditionalInformation from './additional-Information';
import { Contact } from './contact';
import { StoredDetails } from './stored-details';
import Holders from './holders';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';

const Details = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  const [activeDetailIndex, setActiveDetailIndex] = useState(0);

  const detailsMenu = [
    'Unit Details',
    'Payment Details',
    'Additional Information',
    'Contacts',
    'Stored Items’ Details',
    'Lien Holders',
  ];

  const detailComponents = [
    <UnitDetails key="unit" />,
    <PaymentDetails key="payment" />,
    <AdditionalInformation key="additional" />,
    <Contact key="contact" />,
    <StoredDetails key="stored" />,
    <Holders key="holders" />,
  ];

  return (
    <div className="flex flex-col gap-4 min-[940px]:flex-row">
      <div className={twMerge('h-full', shadow)} style={style}>
        {detailsMenu.map((item, i) => (
          <div
            key={i}
            className={twMerge(
              'cursor-pointer px-3 py-2',
              activeDetailIndex === i ? 'bg-gray-175' : 'bg-white',
            )}
            onClick={() => setActiveDetailIndex(i)}
          >
            <Text
              style={TextStyle.BodyBaseMedium}
              className="mx-2 text-nowrap text-gray-900"
              value={item}
            />
          </div>
        ))}
      </div>

      {detailComponents[activeDetailIndex]}
    </div>
  );
};

export default Details;
