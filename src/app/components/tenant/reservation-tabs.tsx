'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Dropdown from '@/app/reusable/dropdown';
import IconDown from '@/assets/icons/down_light.svg';
import { useDataStore } from '@/store/zustand/data';
import { useState } from 'react';

export default function ReservationTabs() {
  const { borderRadius, primaryColor } = useDataStore();

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };
  const reservations = ['Reservation 1', 'Reservation 2', 'Reservation 3'];
  const [activeReservation, setActiveReservation] = useState(0);
  const newReservation = ['Reservation 5', 'Reservation 6'];
  const onClick = () => {};

  return (
    <div className="flex flex-col gap-4">
      <div className="flex w-full justify-end">
        <Dropdown
          poper={
            <div
              className="flex cursor-pointer items-center gap-1 bg-gray-525 py-[10px] pl-6 pr-[9px] text-sm/6 font-normal text-gray-900"
              style={buttonStyle}
            >
              <Text
                style={TextStyle.BodySmNormal}
                className="text-nowrap text-white"
                value={'Create New Reservation'}
              />
              <div className="px-2">
                <IconDown />
              </div>
            </div>
          }
          position="bottom"
          items={newReservation.map((sub) => ({
            title: sub,
          }))}
          onClick={onClick}
        />
      </div>
      <div className="flex flex-col">
        <div className="flex">
          {reservations.map((reservation: string, i) => (
            <div
              key={i}
              className="mr-4 flex h-10 cursor-pointer flex-col justify-between"
              onClick={() => setActiveReservation(i)}
            >
              <Text
                style={TextStyle.BodyBaseSemibold}
                className="text-nowrap text-gray-525"
                value={reservation}
              />
              {activeReservation == i && (
                <div className="h-[2px] w-full bg-gray-525"></div>
              )}
            </div>
          ))}
        </div>

        <div className="h-[2px] w-full bg-gray-275"></div>
      </div>
    </div>
  );
}
