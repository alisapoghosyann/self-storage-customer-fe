import { twMerge } from 'tailwind-merge';
import Button from '../button/button';

interface IRadio {
  id: string;
  active: boolean;
  onClick: () => void;
}

const RadioButton = ({ id, active, onClick }: IRadio) => {
  return (
    <Button
      id={id}
      type="button"
      className={twMerge(
        'flex size-5 items-center justify-center rounded-full border border-gray-150 p-0',
        active && 'border-gray-500',
      )}
      onClick={onClick}
    >
      <span
        className={twMerge(
          'size-3.5 rounded-full',
          active ? 'bg-gray-500' : '',
        )}
      />
    </Button>
  );
};

export default RadioButton;
