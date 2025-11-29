import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface HoldersDetailsData {
  'Lien Holders': string[];
}

const holdersData: HoldersDetailsData = {
  'Lien Holders': ['Lien Holder 1', 'Lien holder 2', 'lorem ipsum text'],
};
export default function Holders() {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  return (
    <div
      className={twMerge(
        'grid w-full grid-cols-1 gap-5 bg-white p-3',
        'h-[fit-content]',
        shadow,
      )}
      style={style}
    >
      <div>
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-nowrap text-gray-800"
          value="Lien Holders"
        />

        <Text
          style={TextStyle.BodyBaseNormal}
          className="mr-1 mt-1 break-words text-gray-600"
          value={holdersData['Lien Holders'].join(', ')}
        />
      </div>
    </div>
  );
}
