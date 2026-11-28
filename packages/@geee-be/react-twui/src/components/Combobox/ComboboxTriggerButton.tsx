import { ChevronDownIcon } from '@radix-ui/react-icons';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Style } from '../../helpers/style.js';
import { cn } from '../../helpers/utils.js';
import { Button } from '../Button/index.js';

const ComboboxTriggerButton = ({
  ref,
  'aria-expanded': ariaExpanded,
  children,
  className,
  disabled,
  placeholder,
  ...props
}: ComponentPropsWithoutRef<typeof Button> & {
  placeholder: ReactNode;
} & { ref?: React.Ref<HTMLButtonElement> }) => (
  <Button
    ref={ref}
    variant="input"
    role="combobox"
    aria-expanded={ariaExpanded}
    {...props}
    disabled={disabled}
    className={cn(
      'justify-between overflow-x-auto',
      disabled && [Style.inputColorStateDisabled(), 'opacity-100'],
      className,
    )}
  >
    <div className="min-w-0 min-h-6 content-center">
      {children ? (
        <div className="truncate select-none text-control-fg">{children}</div>
      ) : (
        <div className="truncate select-none text-control-fg/50">
          {placeholder}
        </div>
      )}
    </div>
    <div
      className={cn(
        'text-control-fg right-0 ml-2',
        disabled && 'text-transparent',
      )}
    >
      <ChevronDownIcon />
    </div>
  </Button>
);

ComboboxTriggerButton.displayName = Button.displayName;

export { ComboboxTriggerButton };
