import FlagIcon from '@/assets/icons/flag.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import TextField from '@/app/elements/input/input';
import { useFormContext } from 'react-hook-form';
import Button from '@/app/elements/button/button';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import React from 'react';
import TrashIcon from '@/assets/icons/trash.svg';
import { twMerge } from 'tailwind-merge';
import DraggableIcon from '@/assets/icons/draggable-dots.svg';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { IReservationFormValues } from '@/types/data-types/reservation';
import { useDataStore } from '@/store/zustand/data';

const PhoneNumber = ({
  data,
  onTriger,
  onChange,
}: {
  data: IPhoneNumber[];
  onTriger: () => void;
  onChange: (list: IPhoneNumber[]) => void;
}) => {
  const methods = useFormContext<IReservationFormValues>();
  const { trigger, formState } = methods;
  const { borderRadius, primaryColor } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };

  const styleForInput = {
    ...radius,
  };
  const defaultPhoneNumbers = [
    {
      id: 1,
      phoneCountryCode: 1,
      phoneNumber: '',
      extension: null,
      SMSCapable: false,
    },
  ];

  const phoneNumbers = Array.isArray(data) ? data : defaultPhoneNumbers;
  const handleSetNumber = (value: string, index: number) => {
    const formattedNumber = value
      .replace(/\D/g, '')
      .replace(
        /^1?(\d{0,3})(\d{0,3})?(\d{0,4})?$/,
        (_, area, central, line) => {
          let formatted = '+1';
          if (area) formatted += `(${area}`;
          if (area && area.length === 3 && value.length > 6) formatted += ')';
          if (central) formatted += ` ${central}`;
          if (line) formatted += ` - ${line}`;
          return formatted;
        },
      );

    if (value.replace(/\D/g, '').length > 11) return;
    const updatedPhoneNumbers = [...phoneNumbers];
    updatedPhoneNumbers[index] = {
      id: index,
      phoneNumber: formattedNumber,
      phoneCountryCode: 1,
      extension: null,
      SMSCapable: false,
    };
    onChange(updatedPhoneNumbers);
  };

  const addPhoneNumberField = () => {
    let newPhoneNumbers = [];
    if (!phoneNumbers) {
      newPhoneNumbers.push({
        id: 1,
        phoneNumber: '',
        phoneCountryCode: 1,
        extension: null,
        SMSCapable: false,
      });
    } else if (phoneNumbers[phoneNumbers.length - 1].phoneNumber) {
      newPhoneNumbers = [
        ...phoneNumbers,
        {
          id: phoneNumbers.length,
          phoneNumber: '',
          phoneCountryCode: 1,
          extension: null,
          SMSCapable: false,
        },
      ];
    } else {
      newPhoneNumbers = [...phoneNumbers];
    }
    onChange(newPhoneNumbers);
  };

  const onDragEnd = async (result: {
    destination: { index: number } | null;
    source: { index: number };
  }) => {
    if (!result.destination) return;
    const updatedPhoneNumbers = [...phoneNumbers];
    const [movedItem] = updatedPhoneNumbers.splice(result.source.index, 1);
    updatedPhoneNumbers.splice(result.destination.index, 0, movedItem);
    updatedPhoneNumbers.forEach((item, index) => (item.id = index));
    onChange(updatedPhoneNumbers);
    await methods.trigger('phoneNumbers');
  };

  const handleDeleteField = (index: number) => {
    const updatedPhoneNumbers = phoneNumbers.filter((_, i) => i !== index);
    onChange(updatedPhoneNumbers);
    onTriger();
  };

  return (
    <div className="gap-0">
      <div className="mb-1 flex items-center gap-1">
        <Text
          style={TextStyle.BodySmMedium}
          className="truncate text-gray-600"
          value="Phone Number"
        />
        <span className="text-red-600">*</span>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable-0" direction="vertical">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="relative w-full"
            >
              {phoneNumbers?.map((phone, index) => (
                <Draggable
                  key={`phone-${phone.id}`}
                  draggableId={`phone-${phone.id}`}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="relative !left-auto w-full"
                    >
                      <div
                        className={twMerge(
                          index === 0 ? '' : 'flex items-center gap-3',
                        )}
                      >
                        <div className="flex w-full items-center gap-3">
                          <DraggableIcon
                            className={twMerge(
                              formState.errors?.phoneNumbers?.[index]
                                ?.phoneNumber?.message
                                ? 'mb-4'
                                : 'mb-0',
                            )}
                          />

                          <TextField
                            onChange={(e) =>
                              handleSetNumber(e.target.value, index)
                            }
                            onBlur={() =>
                              trigger(`phoneNumbers.${index}.phoneNumber`)
                            }
                            placeholder="+1 (___) ___ - ____"
                            id={`phoneNumber-${index}`}
                            isRequired
                            style={styleForInput}
                            className={twMerge(
                              'w-full border border-gray-250 p-4 pl-14 focus-visible:outline-none',
                              index !== 0 && 'mt-2',
                            )}
                            prefixIcon={<FlagIcon />}
                            value={phone.phoneNumber}
                            error={
                              formState.errors?.phoneNumbers?.[index]
                                ?.phoneNumber?.message as string
                            }
                            inputClassName="w-full "
                            maxLength={18}
                          />
                        </div>

                        {index > 0 && (
                          <TrashIcon
                            className={twMerge(
                              'h-6 w-6',
                              formState.errors?.phoneNumbers?.[index]
                                ?.phoneNumber?.message
                                ? 'mb-4'
                                : 'mt-4',
                            )}
                            onClick={() => handleDeleteField(index)}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <Button
        type="button"
        onClick={addPhoneNumberField}
        className="mb-1 mt-2 flex h-12 w-full items-center justify-center border bg-white px-8 py-3 text-sm/[22.4px] font-medium"
        style={styleForSecondaryButton}
      >
        Add Phone Number
      </Button>
    </div>
  );
};

export default PhoneNumber;
