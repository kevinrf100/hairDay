import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, type ElementType } from 'react';

const inputVariants = cva(
  'flex flex-1 group focus:outline-none text-gray-200 placeholder:text-gray-400 leading-6 placeholder:leading-6',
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

type InputProps = ComponentProps<'input'> &
  VariantProps<typeof inputVariants> & {
    Icon?: ElementType;
  };

const Input = ({ className, variant, Icon, ...props }: InputProps) => {
  return (
    <label className="hover:border-yellow-dark flex items-center gap-2 rounded-lg border border-solid border-gray-500 p-3 transition-colors">
      {Icon && <Icon className="text-yellow h-6 w-6" />}
      <input className={inputVariants({ variant, className })} {...props} />
    </label>
  );
};

export { Input };
