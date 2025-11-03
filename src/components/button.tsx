import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariant = cva(
  'flex flex-row items-center border-2 border-transparent rounded-lg justify-center disabled:pointer-events-none disabled:opacity-30 group',
  {
    variants: {
      variant: {
        default:
          'px-4 gap-2 h-14 text-[0.875rem] text-gray-900 font-bold leading-5',
        icon: 'p-2 [&_svg]:w-6 [&_svg]:h-6',
      },
      color: {
        yellow: 'bg-yellow hover:border-2 hover:border-yellow-light',
        transparent:
          'bg-transparent [&_svg]:text-yellow-light [&_svg]:hover:text-yellow-dark',
      },
    },
    defaultVariants: {
      variant: 'default',
      color: 'yellow',
    },
  },
);

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariant>;

const Button = ({
  className,
  variant,
  color,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button className={buttonVariant({ variant, color, className })} {...props}>
      {children}
    </button>
  );
};

export { Button };
