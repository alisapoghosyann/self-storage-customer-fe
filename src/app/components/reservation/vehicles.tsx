'use client';
import React, { useState } from 'react';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import AccordionSection from '@/app/reusable/accordion/accordion';
import VehiclesForm from './vehicles-form';
import { useDataStore } from '@/store/zustand/data';

const StoredVehicles = () => {
  const [vehicles, setVehicles] = useState<number[]>([]);
  const [idCounter, setIdCounter] = useState(0);
  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForAccordion = {
    ...radius,
  };

  const handleAddVehicle = () => {
    setVehicles((prevVehicles) => [...prevVehicles, idCounter]);
    setIdCounter((prev) => prev + 1);
  };

  const handleDeleteVehicle = (idToRemove: number) => {
    setVehicles((prevVehicles) =>
      prevVehicles.filter((id) => id !== idToRemove),
    );
  };

  return (
    <AccordionSection
      title="Stored Vehicles"
      style={styleForAccordion}
      className={shadow}
    >
      <div className="flex flex-col gap-3">
        {vehicles.map((id, index) => (
          <AccordionSection
            key={id}
            title={`Stored Vehicle ${index + 1}`}
            className="bg-gray-100"
            titleClassName="font-semibold !text-base"
            buttonText="Delete"
            onButtonClick={() => handleDeleteVehicle(id)}
            isOpen={true}
            style={styleForAccordion}
          >
            <VehiclesForm index={index} />
          </AccordionSection>
        ))}
      </div>
      <Button
        type="button"
        onClick={handleAddVehicle}
        className="h-12 w-full bg-white p-0"
      >
        <Text
          style={TextStyle.BodySmMedium}
          className="flex items-center justify-start text-left text-gray-700"
          value="+ Stored Vehicle"
        />
      </Button>
    </AccordionSection>
  );
};

export default StoredVehicles;
