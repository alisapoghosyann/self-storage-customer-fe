import TextField from '@/app/elements/input/input';
import SuffixFt from '@/app/elements/suffix-ft';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { HexColorPicker } from 'react-colorful';
import ColorImage from '@/assets/images/color-set.png';
import { useFormContext, UseFormRegister } from 'react-hook-form';
import { DataState, useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

interface ColorPickerProps {
  register: UseFormRegister<Record<string, string>>;
  placeholder: string;
  id: string;
  label: string;
}

const ColorPicker = ({
  register,
  placeholder,
  id,
  label,
}: ColorPickerProps) => {
  const methods = useFormContext();
  const { setTheme } = useDataStore();
  const color = methods.watch(id);
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLImageElement | null>(null);

  const handleColorChange = (newColor: string) => {
    if (!/^#[0-9A-Fa-f]{6}$/.test(newColor)) {
      return;
    }

    methods.setValue(id, newColor);
    setTheme(id as keyof DataState, newColor);
  };
  const { onChange: onChangeHookForm, ...registerProps } = register(id);

  const togglePicker = () => {
    setShowPicker(!showPicker);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    let inputValue = e.target.value;
    if (inputValue) {
      if (!inputValue.startsWith('#')) {
        inputValue = `#${inputValue.replace(/[^a-zA-Z0-9]/g, '')}`;
      } else {
        inputValue = `#${inputValue.slice(1).replace(/[^a-zA-Z0-9]/g, '')}`;
      }
    }

    onChangeHookForm(e);
    methods.setValue(id, inputValue);
    setTheme(id as keyof DataState, inputValue);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full">
      <TextField
        {...registerProps}
        placeholder={placeholder}
        id={id}
        label={label}
        value={color || ''}
        onChange={handleInputChange}
        inputClassName="rounded-xl"
        suffixIcon={
          <SuffixFt
            content={
              <Image
                ref={buttonRef}
                src={ColorImage || CompanyLogo.src}
                alt="Color Set"
                width={24}
                height={24}
                className="hover:cursor-pointer"
                onClick={togglePicker}
              />
            }
          />
        }
        maxLength={7}
      />

      {showPicker && (
        <div className="absolute right-0 z-50" ref={pickerRef}>
          <HexColorPicker color={color} onChange={handleColorChange} />
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
