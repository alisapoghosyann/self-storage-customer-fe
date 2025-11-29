'use client';
import React, { useState } from 'react';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import AccordionSection from '@/app/reusable/accordion/accordion';
import ContactForm from './contact-form';
import { useDataStore } from '@/store/zustand/data';

const getTitleSuffix = (num: number) => {
  if (num === 1) return 'st';
  if (num === 2) return 'nd';
  if (num === 3) return 'rd';
  return 'th';
};

const Contact = () => {
  const [contacts, setContacts] = useState<number[]>([]);
  const [idCounter, setIdCounter] = useState(0);
  const [hasDefaultContact, setHasDefaultContact] = useState(false);
  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForAccordion = {
    ...radius,
  };

  const handleAddContact = () => {
    if (!hasDefaultContact) {
      setHasDefaultContact(true);
    } else {
      setContacts((prevContacts) => [...prevContacts, idCounter]);
      setIdCounter((prev) => prev + 1);
    }
  };

  const handleDeleteContact = (idToRemove: number) => {
    setContacts((prevContacts) =>
      prevContacts.filter((id) => id !== idToRemove),
    );
  };

  return (
    <AccordionSection
      title="Contact Person"
      style={styleForAccordion}
      className={shadow}
    >
      <div className="flex flex-col gap-3">
        {contacts.map((id, index) => (
          <AccordionSection
            key={id}
            title={
              index === 0
                ? 'Default Contact Person'
                : `${index}${getTitleSuffix(index)} Contact Person`
            }
            className="bg-gray-100"
            titleClassName="font-semibold !text-base"
            buttonText="Delete"
            onButtonClick={() => handleDeleteContact(id)}
            isOpen={true}
            style={styleForAccordion}
          >
            <ContactForm index={index} />
          </AccordionSection>
        ))}
      </div>

      <Button
        type="button"
        onClick={handleAddContact}
        className="h-12 w-full bg-white p-0"
      >
        <Text
          style={TextStyle.BodySmMedium}
          className="text-left text-gray-700"
          value="+ Add Another Contact Person"
        />
      </Button>
    </AccordionSection>
  );
};

export default Contact;
