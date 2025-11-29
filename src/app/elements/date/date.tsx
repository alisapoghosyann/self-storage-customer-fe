import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import CalendarIcon from '@/assets/icons/calendar.svg';
import { Text, TextStyle } from '../typography/text';
import { twMerge } from 'tailwind-merge';
import { useCallback, useRef, useState } from 'react';
import VectorRight from '@/assets/icons/vector-right.svg';
import VectorLeft from '@/assets/icons/vector-left.svg';
import VectorDown from '@/assets/icons/vector-down.svg';
import Button from '../button/button';

interface ISelectDate {
  id: string;
  onChange: (date: Date | null) => void;
  date: Date | null;
  isRequired?: boolean;
  placeholder?: string;
  label?: string;
  labelClassName?: string;
  setIsdatepickerOpen?: (isOpen: boolean) => void;
  mode?: 'dob' | 'future';
  minDate?: Date;
  maxDate?: Date;
  dateClassName?: string;
  inputClassName?: string;
}

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const generateYears = (startYear: number, endYear: number) => {
  return Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i,
  ).reverse();
};

const SelectDate = ({
  id,
  onChange,
  placeholder,
  date,
  label,
  isRequired = false,
  labelClassName,
  setIsdatepickerOpen,
  mode = 'future',
  minDate: propMinDate,
  maxDate: propMaxDate,
  dateClassName = '',
  inputClassName = '',
}: ISelectDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const defaultDate = mode === 'dob' ? new Date(1990, 0, 1) : today;
  const minDate = mode === 'dob' ? new Date(1930, 0, 1) : propMinDate || today;
  const maxDate = mode === 'dob' ? today : propMaxDate || undefined;

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isMonthYearOpen, setIsMonthYearOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(defaultDate.getMonth());
  const [selectedYear, setSelectedYear] = useState(defaultDate.getFullYear());
  const calRef = useRef<DatePicker | null>(null);
  const [currentDate, setCurrentDate] = useState<Date | null>(
    date || defaultDate,
  );

  const years =
    mode === 'dob'
      ? generateYears(1930, today.getFullYear())
      : generateYears(today.getFullYear(), today.getFullYear() + 10);

  const updateSelectedDate = useCallback(
    (month: number, year: number) => {
      const validDate = date instanceof Date ? date : new Date(year, month, 1);
      const newDate = new Date(year, month, validDate.getDate());
      setSelectedMonth(month);
      setSelectedYear(year);
      onChange(newDate);
      setIsMonthYearOpen(false);
    },
    [date, onChange],
  );
  const handleDateChange = (newDate: Date | null) => {
    if (!newDate) {
      const defaultNewDate = mode === 'dob' ? defaultDate : today;
      setCurrentDate(defaultNewDate);
      onChange(defaultNewDate);
      return;
    }

    const finalDate = new Date(selectedYear, selectedMonth, newDate.getDate());
    setCurrentDate(finalDate);
    onChange(finalDate);
  };

  const isDateDisabled = (date: Date) => {
    if (mode === 'dob') {
      return date > today;
    }
    return date < today;
  };

  const canNavigateBack = (monthDate: Date) => {
    if (mode === 'dob') {
      return true;
    }
    const firstDayOfMonth = new Date(
      monthDate.getFullYear(),
      monthDate.getMonth(),
      1,
    );
    return firstDayOfMonth >= today;
  };

  const canNavigateForward = (monthDate: Date) => {
    if (mode === 'future') {
      return true;
    }
    const lastDayOfMonth = new Date(
      monthDate.getFullYear(),
      monthDate.getMonth() + 1,
      0,
    );
    return lastDayOfMonth <= today;
  };

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={id} className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className={twMerge('text-gray-600', labelClassName)}
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
        </label>
      )}
      <div
        className={twMerge(
          'flex w-full justify-between rounded-xl border border-gray-250 bg-white',
          dateClassName,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <DatePicker
          ref={calRef}
          id={id}
          selected={currentDate}
          className={twMerge(
            'h-11 rounded-xl px-4 outline-none',
            inputClassName,
          )}
          onChange={handleDateChange}
          dateFormat="MM/dd/yyyy"
          minDate={minDate}
          maxDate={maxDate}
          placeholderText={placeholder}
          onCalendarOpen={() => {
            if (setIsdatepickerOpen) setIsdatepickerOpen(true);
            setIsCalendarOpen(true);
          }}
          onCalendarClose={() => {
            if (setIsdatepickerOpen) setIsdatepickerOpen(false);
            setIsCalendarOpen(false);
          }}
          onMonthChange={(date) => {
            setSelectedMonth(date.getMonth());
            setSelectedYear(date.getFullYear());
          }}
          autoComplete="off"
          shouldCloseOnSelect={false}
          filterDate={(date) => !isDateDisabled(date)}
          renderCustomHeader={({ decreaseMonth, increaseMonth, monthDate }) => (
            <div className="flex items-center justify-between px-6 pb-2">
              <div className="flex items-center gap-1">
                <div className="flex items-center justify-center gap-1 text-gray-900">
                  <Text
                    value={months[selectedMonth]}
                    style={TextStyle.BodyLgSemiBold}
                  />
                  <Text value={selectedYear} style={TextStyle.BodyLgSemiBold} />
                </div>

                <button
                  className="rounded-md p-1 text-gray-400"
                  onClick={() => setIsMonthYearOpen(!isMonthYearOpen)}
                >
                  {isMonthYearOpen ? <VectorDown /> : <VectorRight />}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  className={twMerge(
                    'hover:text-primary-600 focus:text-primary-600 active:text-primary-600 rounded-md p-2 text-gray-400',
                    'hover:bg-gray-100',
                    !canNavigateBack(monthDate) &&
                      'cursor-not-allowed opacity-50 hover:bg-transparent hover:text-gray-400',
                  )}
                  onClick={decreaseMonth}
                  disabled={!canNavigateBack(monthDate)}
                >
                  <VectorLeft />
                </button>
                <button
                  className={twMerge(
                    'hover:text-primary-600 focus:text-primary-600 active:text-primary-600 rounded-md p-2 text-gray-400 hover:bg-gray-100',
                    !canNavigateForward(monthDate) &&
                      'cursor-not-allowed opacity-50 hover:bg-transparent hover:text-gray-400',
                  )}
                  onClick={increaseMonth}
                  disabled={!canNavigateForward(monthDate)}
                >
                  <VectorRight />
                </button>
              </div>

              {isMonthYearOpen && (
                <div className="absolute right-[15px] top-[60px] z-30 flex h-[314px] w-[302px] flex-col gap-2 rounded-xl border-[1px] border-gray-200 bg-white text-gray-900">
                  <div className="flex w-full items-center justify-center rounded-t-xl border-b-[1px] px-5 pb-4 pt-5 text-gray-900">
                    <Text
                      value={months[monthDate.getMonth()]}
                      style={TextStyle.BodyLgSemiBold}
                      className="flex-1"
                    />
                    <Text
                      value={monthDate.getFullYear()}
                      style={TextStyle.BodyLgSemiBold}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex">
                    <div className="scrollable-list flex flex-1 flex-col gap-4 pl-5">
                      {months.map((month, index) => (
                        <div
                          key={index}
                          onClick={() =>
                            updateSelectedDate(index, selectedYear)
                          }
                        >
                          <Text
                            value={month}
                            style={TextStyle.BodySmMedium}
                            className={twMerge(
                              'hover:bg-primary-50 flex cursor-pointer items-center justify-center rounded-lg px-[10.5px] py-[5px]',
                              index === monthDate.getMonth() && 'bg-primary-50',
                            )}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="scrollable-list flex flex-1 flex-col gap-4 pb-3 pr-5">
                      {years.map((year, index) => (
                        <div
                          key={index}
                          onClick={() =>
                            updateSelectedDate(selectedMonth, year)
                          }
                        >
                          <Text
                            value={year}
                            style={TextStyle.BodySmMedium}
                            className={twMerge(
                              'hover:bg-primary-50 flex cursor-pointer items-center justify-center rounded-lg px-[10.5px] py-[5px]',
                              year === monthDate.getFullYear() &&
                                'bg-primary-50',
                            )}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          dayClassName={(day) => {
            return twMerge(
              'hover:bg-primary-200 !rounded-full',
              day.toDateString() === today.toDateString() &&
                '!bg-transparent !text-gray-800',
              date instanceof Date &&
                day.toDateString() === date.toDateString() &&
                'border-none !rounded-full p-[10px] w-[40px] h-[40px]',
              isDateDisabled(day) && 'text-gray-300 cursor-not-allowed',
            );
          }}
        >
          <div className="absolute bottom-0 right-0 mb-3 mr-6 flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                if (calRef.current) {
                  calRef.current.setOpen(false);
                }
                if (setIsdatepickerOpen) setIsdatepickerOpen(false);
                setIsCalendarOpen(false);
                onChange(null);
              }}
              className="px-7 py-[13px]"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (calRef.current) {
                  calRef.current.setOpen(false);
                }
                if (setIsdatepickerOpen) setIsdatepickerOpen(false);
                setIsCalendarOpen(false);
              }}
              className="px-7 py-[13px]"
            >
              Save
            </Button>
          </div>
        </DatePicker>
        <label
          htmlFor={id}
          className={twMerge(
            'flex cursor-pointer items-center p-3 text-gray-400',
            isCalendarOpen ? 'text-primary-600' : 'text-gray-400',
          )}
        >
          <CalendarIcon className="h-5 w-5" />
        </label>
      </div>
    </div>
  );
};

export default SelectDate;
