'use client';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import RefreshIcon from '@/assets/icons/refresh.svg';
import PreviousIcon from '@/assets/icons/prev.svg';
import SettingsIcon from '@/assets/icons/settings.svg';
import PrevIcon from '@/assets/icons/previous.svg';
import NextIcon from '@/assets/icons/next.svg';
import { twMerge } from 'tailwind-merge';
import { usePathname } from 'next/navigation';
import React from 'react';

interface IEditorHeaderProps {
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

const EditorHeader = ({ isExpanded, setIsExpanded }: IEditorHeaderProps) => {
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');
  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <div
      className={twMerge(
        !isHomepageEdit
          ? 'hidden'
          : 'flex items-center gap-4 bg-primary-400 py-3 pl-4',
      )}
    >
      <Button
        type="button"
        className="rounded-xl border border-primary-300 bg-white px-4 py-3"
      >
        <div className="flex items-center gap-2">
          <PreviousIcon />
          <Text
            style={TextStyle.BodySmSemibold}
            className="text-nowrap text-primary-300"
            value="Back to Admin Portal"
          />
        </div>
      </Button>

      <Button
        type="button"
        className="rounded-xl border border-primary-300 bg-white p-3"
        onClick={toggleSidebar}
      >
        <SettingsIcon />
      </Button>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          className="rounded-xl border border-primary-300 bg-white p-3"
        >
          <PrevIcon />
        </Button>

        <Button
          type="button"
          className="rounded-xl border border-primary-300 bg-white p-3"
        >
          <NextIcon />
        </Button>

        <Button
          type="button"
          className="rounded-xl border border-primary-300 bg-white p-3"
        >
          <RefreshIcon />
        </Button>
      </div>
    </div>
  );
};

export default EditorHeader;
