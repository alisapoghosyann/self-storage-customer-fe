'use client';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import ImageComponent from '@/app/reusable/image';
import UnitCard from '@/assets/images/unitCard.png';
import { useDataStore } from '@/store/zustand/data';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';

export default function SuggestedUnits() {
  const { borderRadius, borderColor, borderWidth, shadow } = useDataStore();
  const [expandedUnits, setExpandedUnits] = useState<Record<number, boolean>>(
    {},
  );

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const units = [
    {
      imageSrc: UnitCard,
      unitId: 'Unit #243',
      price: '$55.00',
      categories: [
        '10’x10’x10’',
        'Drive up',
        'Interior',
        'Climate control',
        'Interior',
        'Interior',
        'Climate control',
      ],
    },
    {
      imageSrc: UnitCard,
      unitId: 'Unit #243',
      price: '$55.00',
      categories: [
        '10’x10’x10’',
        'Drive up',
        'Interior',
        'Climate control',
        'Interior',
        'Interior',
        'Climate control',
      ],
    },
  ];

  const toggleExpanded = (index: number) => {
    setExpandedUnits((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  return (
    <div className="w-full flex-col">
      <Text
        style={TextStyle.BodySmSemibold}
        className="text-gray-900"
        value="You might like"
      />
      <div className="flex w-full flex-col gap-2 xs:flex-row md:flex-col">
        {units.map((unit, i) => {
          const isExpanded = expandedUnits[i];
          const categoriesToShow = isExpanded
            ? unit.categories
            : unit.categories.slice(0, 5);

          return (
            <div
              key={i}
              className={twMerge(
                'mt-4 bg-white p-4 xs:w-full md:min-w-full',
                shadow,
              )}
              style={style}
            >
              <div className="h-[146px]">
                <ImageComponent
                  src={unit.imageSrc}
                  style={radius}
                  width={232}
                  height={146}
                  className="!rounded-b-none"
                />
              </div>

              <div className="mt-3 flex items-center justify-between">
                <Text
                  style={TextStyle.BodyXlSemiBold}
                  className="text-gray-900"
                  value={unit.unitId}
                />
                <Text
                  style={TextStyle.BodyXlSemiBold}
                  className="text-gray-425"
                  value={unit.price}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {categoriesToShow.map((category, idx) => (
                  <div key={idx} className="bg-gray-125 p-2">
                    <Text
                      style={TextStyle.BodyXsSemibold}
                      className="text-gray-600"
                      value={category}
                    />
                  </div>
                ))}

                {unit.categories.length > 5 && (
                  <div
                    className="cursor-pointer p-2 hover:bg-gray-200"
                    onClick={() => toggleExpanded(i)}
                  >
                    <Text
                      style={TextStyle.BodyXsSemibold}
                      className="text-gray-600"
                      value={
                        isExpanded
                          ? 'Show Less'
                          : `+${unit.categories.length - 5}`
                      }
                    />
                  </div>
                )}
              </div>

              <Button
                type="button"
                variant="secondary"
                style={style}
                className="mb-3 mt-3 h-12 w-full border-[1px] border-gray-475"
              >
                <Text
                  style={TextStyle.BodyBaseSemibold}
                  className="text-nowrap text-gray-325"
                  value="Select Unit"
                />
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
