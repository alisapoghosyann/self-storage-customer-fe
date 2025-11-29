'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import React, { useState } from 'react';
import IconDown from '@/assets/icons/dark-down.svg';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';

interface StoredInfoData {
  Make: string;
  Model: string;
  Vin: string;
  'License Plate Number': string;
  'License Plate State': string;
  Note: string;
}

const storedInfo: StoredInfoData = {
  Make: 'Ford',
  Model: 'Fiesta',
  Vin: 'ABCDXXABCDEF12345',
  'License Plate Number': 'DCY0477',
  'License Plate State': 'New York',
  Note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
};

export const StoredDetails = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  const [activeIndexes, setActiveIndexes] = useState<boolean>(true);

  const toggleContact = (active: boolean) => {
    setActiveIndexes(active);
  };

  return (
    <div
      className={twMerge(
        'flex w-full flex-col gap-2 bg-white',
        !activeIndexes ? 'h-[60px]' : 'h-full',
        shadow,
      )}
      style={style}
    >
      <div className="w-full p-3">
        <div
          className="flex cursor-pointer items-center justify-between"
          onClick={() => toggleContact(!activeIndexes)}
        >
          <Text
            style={TextStyle.BodyBaseSemibold}
            className="text-nowrap text-gray-800"
            value="Stored Vehicle 1"
          />
          <IconDown
            className={twMerge(
              'transition-transform duration-300',
              activeIndexes ? 'rotate-180' : '',
            )}
          />
        </div>

        <div
          className={
            activeIndexes
              ? 'mt-4 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3'
              : 'hidden'
          }
        >
          <div>
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-nowrap text-gray-800"
              value="Make"
            />
            <Text
              style={TextStyle.BodyBaseNormal}
              className="mt-1 text-nowrap text-gray-600"
              value={storedInfo['Make']}
            />
          </div>
          <div>
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-nowrap text-gray-800"
              value="Model"
            />
            <Text
              style={TextStyle.BodyBaseNormal}
              className="mt-1 text-nowrap text-gray-600"
              value={storedInfo['Model']}
            />
          </div>
          <div>
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-nowrap text-gray-800"
              value="Vin"
            />
            <Text
              style={TextStyle.BodyBaseNormal}
              className="mt-1 break-words text-gray-600"
              value={storedInfo['Vin']}
            />
          </div>

          <div>
            <Text
              style={TextStyle.BodyBaseMedium}
              className="break-normal text-gray-800"
              value="License Plate Number"
            />
            <Text
              style={TextStyle.BodyBaseNormal}
              className="mt-1 text-gray-600"
              value={storedInfo['License Plate Number']}
            />
          </div>

          <div>
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-nowrap text-gray-800"
              value="License Plate State"
            />
            <Text
              style={TextStyle.BodyBaseNormal}
              className="mt-1 text-gray-600"
              value={storedInfo['License Plate State']}
            />
          </div>
        </div>
        <div className={activeIndexes ? 'col-span-3 mt-4' : 'hidden'}>
          <Text
            style={TextStyle.BodyBaseMedium}
            className="text-nowrap text-gray-800"
            value="Note"
          />
          <Text
            style={TextStyle.BodyBaseNormal}
            className="mt-1 text-gray-600"
            value={storedInfo['Note']}
          />
        </div>
      </div>
    </div>
  );
};
