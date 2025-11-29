'use client';
import { twMerge } from 'tailwind-merge';
import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'upload';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant,
  onClick,
  className,
  style,
  disabled = false,
  ...props
}) => {
  const baseClasses = 'py-2 px-4  focus:outline-none transition duration-200';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary-500  text-white ';
      break;
    case 'secondary':
      variantClasses = 'bg-white text-primary-500 ';
      break;
    case 'tertiary':
      variantClasses = 'bg-red-600 text-white';
      break;
    case 'upload':
      variantClasses =
        'bg-primary-100 text-primary-300 hover:shadow-sky active:shadow-inner-sky';
      break;
    default:
      variantClasses = 'focus:ring-0';
      break;
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={twMerge(
        disabled ? 'opacity-50' : '',
        baseClasses,
        variantClasses,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
