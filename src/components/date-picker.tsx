import { cva, type VariantProps } from 'class-variance-authority';
import { useState, type ComponentProps } from 'react';

const datePickerVariants = cva(
  'flex py-2 px-4 text-gray-200 hover:text-yellow rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow focus:border-transparent disabled:opacity-30',
  {
    variants: {
      variant: {
        default: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

type DatePickerProps = Omit<ComponentProps<'input'>, 'type'> &
  VariantProps<typeof datePickerVariants> & {
    value?: string;
    onChange?: (value: string) => void;
  };

const DatePicker = ({
  className,
  variant,
  value,
  onChange,
  ...props
}: DatePickerProps) => {
  const [timeSlot, setTimeSlot] = useState<string>('HH:MM');
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;

    // Only allow numbers and :
    if (!/^[\d:]*$/.test(newValue)) {
      return;
    }

    // Format the input as HH:00
    if (newValue.length === 2 && !value?.includes(':')) {
      const hour = parseInt(newValue);
      if (hour >= 0 && hour <= 23) {
        onChange?.(`${newValue.padStart(2, '0')}:00`);
      }
      return;
    }

    onChange?.(newValue);
  };

  return (
    <input
      type="time"
      className={datePickerVariants({ variant, className })}
      value={value}
      onChange={handleChange}
      placeholder="HH:00"
      maxLength={5}
      {...props}
    />
  );
};

export { DatePicker };
