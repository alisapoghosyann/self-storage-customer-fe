import { Text, TextStyle } from '@/app/elements/typography/text';
import React from 'react';

const Info = () => {
  const storageContact = {
    phoneNumbers: [
      '+1 (456) 459–6543',
      '+1 (456) 459–6543',
      '+1 (456) 459–6543',
    ],
    workingHours: [
      'Wed 9:30 AM – 6:00 PM',
      '9:30 AM – 6:00 PM',
      '9:30 AM – 6:00 PM',
      'Wed 9:30 AM – 6:00 PM',
      '9:30 AM – 6:00 PM',
      '9:30 AM – 6:00 PM',
    ],
    facilityFeatures: [
      'Month-to-Month Rentals',
      'Climate Control',
      'Elevator Access',
      'Tenant Property Protection Plan Available',
      'Video Surveillance',
      'Computerized Keypad Access',
      'No Appointment Necessary',
      'Moving Carts Available for Use',
      'Indoor Facilities',
      'All-Weather Loading Bay',
      'Covered Loading',
    ],
  };

  return (
    <div className="mt-[30px] md:mt-[84px]">
      <Text
        style={TextStyle.BodyMdBold}
        className="text-nowrap text-gray-900"
        value="Phone Number"
      />
      {storageContact.phoneNumbers.map((number, ind) => (
        <Text
          key={ind}
          style={TextStyle.BodyBaseMedium}
          className="mt-1 text-gray-900"
          value={number}
        />
      ))}

      <Text
        style={TextStyle.BodyMdBold}
        className="mt-6 text-nowrap text-gray-900"
        value="Working Hours"
      />
      {storageContact.workingHours.map((hours, ind) => (
        <Text
          key={ind}
          style={TextStyle.BodyBaseMedium}
          className="mt-1 text-gray-900"
          value={hours}
        />
      ))}

      <Text
        style={TextStyle.BodyMdBold}
        className="mt-6 text-nowrap text-gray-900"
        value="Phone Number"
      />
      {storageContact.facilityFeatures.map((features, ind) => (
        <Text
          key={ind}
          style={TextStyle.BodyBaseMedium}
          className="mt-1 text-gray-900"
          value={features}
        />
      ))}
    </div>
  );
};

export default Info;
