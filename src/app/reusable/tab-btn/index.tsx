import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import React from 'react';
import { twMerge } from 'tailwind-merge';

type TabButtonProps = {
  value: string;
  onClick: (period: string) => void;
  isActive: boolean;
};

const TabButton: React.FC<TabButtonProps> = ({ value, onClick, isActive }) => {
  const { borderRadius } = useDataStore();

  const style = {
    borderRadius: `${borderRadius || 0}px`,
  };
  return (
    <Button
      type="button"
      className={twMerge(
        'h-full w-full py-1',
        isActive ? 'bg-gray-100' : 'bg-white hover:text-gray-525',
      )}
      onClick={() => onClick(value)}
      style={style}
    >
      <Text
        style={TextStyle.BodySmMedium}
        value={value}
        className={twMerge(!isActive ? 'text-gray-525' : 'text-gray-700')}
      />
    </Button>
  );
};

export default TabButton;
