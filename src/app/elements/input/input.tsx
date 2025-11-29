import { ChangeEvent, FC, InputHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '../typography/text';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (
    event: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
  ) => void;
  error?: string;
  id: string;
  type?: string | undefined;
  isTextarea?: boolean;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  borderRadius?: string;
  suffixIcon?: ReactNode;
  suffixIconClassName?: string;
  isRequired?: boolean;
  warningClassName?: string;
  warning?: string;
  prefixIcon?: ReactNode;
  style?: React.CSSProperties;
}

const TextField: FC<TextFieldProps> = ({
  label,
  placeholder = '',
  value,
  onChange,
  error,
  id,
  type = '',
  borderRadius,
  labelClassName = '',
  inputClassName = '',
  errorClassName = '',
  prefixIcon,
  isRequired,
  isTextarea = false,
  suffixIcon,
  warning,
  warningClassName,
  suffixIconClassName,
  style,
  ...otherProps
}) => {
  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <label htmlFor={id} className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className={twMerge('text-gray-700', labelClassName)}
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
        </label>
      )}
      <div className="relative flex w-full items-center">
        {isTextarea ? (
          <textarea
            id={id}
            value={value}
            onChange={onChange}
            rows={4}
            placeholder={placeholder}
            className={twMerge(
              'w-full shrink-0 border bg-white px-5 py-3 text-base/[25.6px] text-gray-400 outline-none placeholder:text-base/[25.6px] placeholder:font-normal placeholder:text-gray-400 focus:outline-none',
              suffixIcon ? 'pr-[52px]' : 'pr-3',
              borderRadius,
              inputClassName,
              error ? 'border-red-600' : 'border-gray-250',
            )}
            style={style}
          />
        ) : (
          <>
            {prefixIcon && <div className="absolute left-4">{prefixIcon}</div>}

            <input
              type={type}
              id={id}
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              style={style}
              className={twMerge(
                'w-full shrink-0 border bg-white px-5 py-3 text-base/[25.6px] text-gray-400 outline-none placeholder:text-base/[25.6px] placeholder:font-normal placeholder:text-gray-400 focus:outline-none',
                prefixIcon ? 'pl-[52px]' : 'pl-3',
                borderRadius,
                inputClassName,
                error ? 'border-red-600' : 'border-gray-250',
              )}
              {...otherProps}
            />
            {suffixIcon && (
              <div
                className={twMerge(
                  'absolute right-4 flex items-center justify-center',
                  suffixIconClassName,
                )}
              >
                {suffixIcon}
              </div>
            )}
          </>
        )}
      </div>

      {(error || warning) && (
        <div
          className={error ? errorClassName : warning ? warningClassName : ''}
        >
          <Text
            style={TextStyle.BodySmallRegular}
            value={(error || warning) ?? ''}
            className={
              error ? 'text-red-600' : warning ? 'text-orange-600' : ''
            }
          />
        </div>
      )}
    </div>
  );
};

export default TextField;
