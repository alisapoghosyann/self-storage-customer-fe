'use client';
import { useState, ReactNode } from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';
import ArrowIcon from '../elements/arrow/arrow';

interface AccordionItemProps {
  id: number;
  title: string;
  content: string;
  isOpen: boolean;
  titleclassName?: string;
  contentclassName?: string;
  headerclassName?: string;
  textclassName?: string;
  openBgColor?: string;
  hideIcons?: boolean;
  openIcon?: ReactNode;
  toggleAccordion: (id: number) => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  title,
  content,
  isOpen,
  toggleAccordion,
  openBgColor,
  titleclassName,
  contentclassName,
  textclassName,
  headerclassName,
  openIcon = <ArrowIcon />,
}) => {
  const { secondaryColor, borderRadius, shadow } = useDataStore();
  const bgColor = isOpen
    ? { backgroundColor: openBgColor || secondaryColor }
    : {};
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...bgColor,
    ...radius,
  };

  return (
    <div
      className={twMerge(
        'bg-white p-6 transition-all duration-300',
        headerclassName,
        shadow,
      )}
      style={style}
    >
      <div
        className={twMerge(
          'flex cursor-pointer select-none items-center justify-between transition-all duration-300',
          contentclassName,
        )}
        onClick={() => toggleAccordion(id)}
      >
        <Text
          style={TextStyle.BodyXlSemiBold}
          className={twMerge(
            'max-w-40 truncate text-gray-800 transition-all duration-300 xxs:max-w-60 xs:max-w-max',
            titleclassName,
          )}
          value={title}
        />
        <span
          className={twMerge(
            'transition-all duration-300',
            isOpen ? 'rotate-180' : 'rotate-0',
          )}
        >
          {openIcon}
        </span>
      </div>

      <div
        className={twMerge(
          'overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <Text
          style={TextStyle.BodyBaseNormal}
          className={twMerge('mt-4 text-gray-700', textclassName)}
          value={content}
        />
      </div>
    </div>
  );
};

interface AccordionProps {
  data: {
    id: number;
    title: string;
    content: string;
  }[];
  headerclassName?: string;
  titleclassName?: string;
  contentclassName?: string;
  textclassName?: string;
  openBgColor?: string;
  hideIcons?: boolean;
  openIcon?: ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({
  data,
  headerclassName,
  titleclassName,
  contentclassName,
  textclassName,
  openBgColor,
  hideIcons,
  openIcon,
}) => {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenAccordion((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className={twMerge('flex w-full flex-col gap-4')}>
      {data.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          title={item.title}
          content={item.content}
          isOpen={openAccordion === item.id}
          toggleAccordion={toggleAccordion}
          headerclassName={headerclassName}
          titleclassName={titleclassName}
          textclassName={textclassName}
          contentclassName={contentclassName}
          openBgColor={openBgColor}
          hideIcons={hideIcons}
          openIcon={openIcon}
        />
      ))}
    </div>
  );
};

export default Accordion;
