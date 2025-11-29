'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import BagIcon from '@/assets/icons/bag-icon.svg';
import LocationIcon from '@/assets/icons/LocationProfile.svg';
import CopyIcon from '@/assets/icons/copy.svg';
import DownloandIcon from '@/assets/icons/download.svg';
import VerticalIcon from '@/assets/icons/dots-vertical.svg';
import Button from '@/app/elements/button/button';
import { useDataStore } from '@/store/zustand/data';
import Dropdown from '@/app/reusable/dropdown';

export default function Unit() {
  const { borderRadius, borderColor, borderWidth } = useDataStore();
  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };

  const changeSection = [
    'Schedule Move-out',
    'Cancel Reservation',
    'Change Rent Rate',
  ];
  const onClick = () => {};

  return (
    <div className="shadow-md w-full rounded bg-white p-4 text-sm">
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <Text
            style={TextStyle.BodyLgSemiBold}
            className="text-nowrap text-gray-900"
            value={[
              { text: 'Unit Name  ', className: 'text-gray-900' },
              {
                text: ' • Moved In',
                className: 'text-gray-375 text-[16px] font-semibold ml-[10px]',
              },
            ]}
          />

          <div className="mt-3 flex items-center gap-2">
            <BagIcon />
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-nowrap text-gray-900"
              value="[Facility Name]"
            />
            <div className="cursor-pointer">
              <CopyIcon />
            </div>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <LocationIcon />
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-nowrap text-gray-900"
              value="[Facility Address]"
            />
            <div className="cursor-pointer">
              <CopyIcon />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-1 sm:h-[100px] sm:items-end sm:justify-between sm:gap-4">
          <div className="flex items-center gap-2">
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-gray-900"
              value={[
                { text: 'Gate Code:', className: 'text-nowrap text-gray-900' },
                {
                  text: ' #117326',
                  className:
                    'text-gray-375 text-nowrap text-[16px] font-semibold mx-[6px]',
                },
              ]}
            />
            <div className="cursor-pointer">
              <CopyIcon />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Text
              style={TextStyle.BodySmMedium}
              className="text-nowrap text-gray-325"
              value="Download Agreement"
            />
            <div className="cursor-pointer">
              <DownloandIcon />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="secondary"
          style={style}
          className="h-12 w-full border border-gray-475"
        >
          <Text
            style={TextStyle.BodySmMedium}
            className="text-nowrap text-gray-350"
            value="Make Payment"
          />
        </Button>

        <Dropdown
          poper={
            <div
              className="flex h-12 w-full cursor-pointer items-center border border-gray-475 px-3 sm:w-auto"
              style={style}
            >
              <VerticalIcon />
            </div>
          }
          position="bottom"
          items={changeSection.map((item) => ({
            title: item,
          }))}
          onClick={onClick}
        />
      </div>
    </div>
  );
}
