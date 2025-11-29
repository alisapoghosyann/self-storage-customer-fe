'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import React, { useState } from 'react';
import IconDown from '@/assets/icons/dark-down.svg';
import { useDataStore } from '@/store/zustand/data';
import { twMerge } from 'tailwind-merge';

interface AdditionalInfoData {
  'Person Name': string;
  'Email Address': string;
  'Primary Phone Number': string;
  'Phone Numbers'?: string[];
  Address: string;
  'Gate Access Code': string;
  Note: string;
}

const contactInfo: AdditionalInfoData[] = [
  {
    'Person Name': 'John Doe',
    'Email Address': 'johndoe12@gmail.com',
    'Primary Phone Number': '+1 918 319 7865',
    Address: '119 E 15th St, New York, New York, 10003',
    'Gate Access Code': '#123',
    Note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
  {
    'Person Name': 'Jane Smith',
    'Email Address': 'janesmith@example.com',
    'Primary Phone Number': '+1 212 555 1234',
    'Phone Numbers': ['+1 918 319 7865', '+1 918 319 7865', '+1 918 319 7865'],
    Address: '500 W 30th St, New York, New York, 10001',
    'Gate Access Code': '#456',
    Note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
];

export const Contact = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  const [activeIndexes, setActiveIndexes] = useState<Set<number>>(new Set([0]));

  const toggleContact = (index: number) => {
    setActiveIndexes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div
      className={twMerge(
        'flex w-full flex-col gap-2 bg-white',
        activeIndexes.size === 0 ? 'h-[120px]' : 'h-full',
        shadow,
      )}
      style={style}
    >
      {contactInfo.map((data, i) => (
        <div key={i} className="border-b border-gray-200 p-4">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => toggleContact(i)}
          >
            <Text
              style={TextStyle.BodyBaseSemibold}
              className="text-nowrap text-gray-800"
              value={
                i === 0 ? 'Default Contact Person' : `Contact Person ${i + 1}`
              }
            />
            <IconDown
              className={twMerge(
                'transition-transform duration-300',
                activeIndexes.has(i) ? 'rotate-180' : '',
              )}
            />
          </div>

          {activeIndexes.has(i) && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <Text
                  style={TextStyle.BodyBaseMedium}
                  className="text-gray-800"
                  value="Person Name"
                />
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="mt-1 text-gray-600"
                  value={data['Person Name']}
                />
              </div>

              <div>
                <Text
                  style={TextStyle.BodyBaseMedium}
                  className="text-gray-800"
                  value="Email Address"
                />
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="mt-1 break-words text-gray-600"
                  value={data['Email Address']}
                />
              </div>

              <div>
                <Text
                  style={TextStyle.BodyBaseMedium}
                  className="text-gray-800"
                  value="Primary Phone Number"
                />
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="mt-1 text-gray-600"
                  value={data['Primary Phone Number']}
                />
              </div>

              {data['Phone Numbers'] && (
                <div>
                  <Text
                    style={TextStyle.BodyBaseMedium}
                    className="text-nowrap text-gray-800"
                    value="Phone Numbers"
                  />
                  <div className="mt-1 flex flex-wrap">
                    <Text
                      style={TextStyle.BodyBaseNormal}
                      className="mt-1 break-words text-gray-600"
                      value={data['Phone Numbers'].join(', ')}
                    />
                  </div>
                </div>
              )}

              <div>
                <Text
                  style={TextStyle.BodyBaseMedium}
                  className="text-gray-800"
                  value="Address"
                />
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="mt-1 break-words text-gray-600"
                  value={data['Address']}
                />
              </div>

              <div>
                <Text
                  style={TextStyle.BodyBaseMedium}
                  className="text-gray-800"
                  value="Gate Access Code"
                />
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="mt-1 text-gray-600"
                  value={data['Gate Access Code']}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <Text
                  style={TextStyle.BodyBaseMedium}
                  className="text-gray-800"
                  value="Note"
                />
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="mt-1 break-words text-gray-600"
                  value={data['Note']}
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
