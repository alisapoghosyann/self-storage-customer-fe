'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import ImageComponent from '@/app/reusable/image';
import React from 'react';
import UnitCard from '@/assets/images/storage.png';
import { useDataStore } from '@/store/zustand/data';
const HeadStorage = () => {
  const { borderRadius } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  return (
    <div className="flex w-full flex-col">
      <Text
        style={TextStyle.Header4}
        className="text-nowrap text-gray-800"
        value="Lorem Ipsum Self Storage"
      />

      <Text
        style={TextStyle.BodyBaseMedium}
        className="mr-1 mt-1 break-words text-gray-600"
        value="349 Hokum Rock Ed, Dennis, MA, 02638"
      />
      <div className="mt-3 max-h-[350px]">
        <ImageComponent
          src={UnitCard}
          style={radius}
          width={232}
          height={146}
          className="cover !rounded-b-none"
        />
      </div>
    </div>
  );
};

export default HeadStorage;
