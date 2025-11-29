import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface FilterItem {
  [key: string]: string | string[];
}

interface StorageUnit {
  Dimension: string;
  'Door Width (ft)': string;
  'Door Height (ft)': string;
  filters: FilterItem[];
}

const unitData: StorageUnit = {
  Dimension: '10’x10’x10’',
  'Door Width (ft)': '2’0',
  'Door Height (ft)': '6’2',
  filters: [
    { 'Unit Type': 'Drive up' },
    { 'Filter 1': 'Lorem Ipsum' },
    { 'Filter 1': 'Lorem Ipsum' },
    { 'Filter 1': 'Lorem Ipsum' },
    {
      Features: [
        'Feature 1',
        'Feature 2',
        'Feature 1',
        'Feature 2',
        'Feature 2',
        'Feature 2',
      ],
    },
  ],
};

const UnitDetails: React.FC = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  const filterItems = unitData.filters.map((item, index) => {
    const key = Object.keys(item)[0] as keyof FilterItem;
    const value = item[key];

    return (
      <div key={index}>
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-gray-800"
          value={key}
        />

        {Array.isArray(value) ? (
          <div className="mt-1 flex flex-wrap gap-1">
            {value.map((val, i) => (
              <Text
                key={i}
                style={TextStyle.BodyBaseNormal}
                className="break-words text-gray-600"
                value={i === value.length - 1 ? val : `${val},`}
              />
            ))}
          </div>
        ) : (
          <Text
            style={TextStyle.BodyBaseNormal}
            className="mt-1 break-words text-gray-600"
            value={value}
          />
        )}
      </div>
    );
  });

  return (
    <div
      className={twMerge(
        'grid w-full grid-cols-1 gap-5 bg-white p-4 sm:grid-cols-2 md:grid-cols-3',
        shadow,
      )}
      style={style}
    >
      <div>
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-gray-800"
          value="Dimension"
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="mt-1 break-words text-gray-600"
          value={unitData.Dimension}
        />
      </div>
      <div>
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-gray-800"
          value="Door Width (ft)"
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="mt-1 break-words text-gray-600"
          value={unitData['Door Width (ft)']}
        />
      </div>
      <div>
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-gray-800"
          value="Door Height (ft)"
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="mt-1 break-words text-gray-600"
          value={unitData['Door Height (ft)']}
        />
      </div>

      {filterItems}
    </div>
  );
};

export default UnitDetails;
