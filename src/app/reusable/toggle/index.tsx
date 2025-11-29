import React from 'react';
import TabButton from '../tab-btn/index';
import { useDataStore } from '@/store/zustand/data';

type TabSwitcherProps = {
  tabs: string[];
  period: string;
  onClick: (newPeriod: string) => void;
};

const TabSwitcher: React.FC<TabSwitcherProps> = ({ tabs, period, onClick }) => {
  const { borderRadius } = useDataStore();

  const style = {
    borderRadius: `${borderRadius || 0}px`,
  };
  return (
    <div
      className="inline-flex h-full w-full border border-gray-200 bg-gray-100 p-1"
      style={style}
    >
      {tabs.map((tab) => (
        <TabButton
          key={tab}
          value={tab}
          onClick={onClick}
          isActive={period === tab}
        />
      ))}
    </div>
  );
};

export default TabSwitcher;
