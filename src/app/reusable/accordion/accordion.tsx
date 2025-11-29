'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import IconDown from '@/assets/icons/chevron-down.svg';
import IconUp from '@/assets/icons/chevron-up.svg';
import Button from '@/app/elements/button/button';

interface AccordionSectionProps {
  title: string;
  children: React.ReactNode;
  childrenClosed?: React.ReactNode;
  className?: string;
  titleClassName?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  hideIcons?: boolean;
  isOpen?: boolean;
  style?: React.CSSProperties;
}

const AccordionSection: React.FC<AccordionSectionProps> = ({
  title,
  children,
  childrenClosed,
  className,
  titleClassName,
  buttonText,
  onButtonClick,
  hideIcons = false,
  isOpen = false,
  style,
}) => {
  const [isSectionOpen, setIsSectionOpen] = useState(isOpen);

  return (
    <div
      className={twMerge(
        'group w-full border border-gray-300 bg-white p-6',
        className,
      )}
      style={style}
    >
      <div
        className={twMerge(
          'flex w-full items-center justify-between hover:cursor-pointer',
          isSectionOpen ? 'mb-4' : '',
        )}
        onClick={() => setIsSectionOpen(!isSectionOpen)}
      >
        <Text
          style={TextStyle.BodyLgBold}
          value={title}
          className={titleClassName}
        />
        <div className="flex items-center gap-3">
          {buttonText && (
            <Button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onButtonClick) onButtonClick();
              }}
              className="bg-gray-100 p-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              <Text
                style={TextStyle.BodySmMedium}
                className="text-red-400"
                value={buttonText}
              />
            </Button>
          )}
          {!hideIcons && (isSectionOpen ? <IconUp /> : <IconDown />)}
        </div>
      </div>
      {isSectionOpen ? <div>{children}</div> : <div>{childrenClosed}</div>}
    </div>
  );
};

export default AccordionSection;
