'use client';

import type { ChangeEvent, InputHTMLAttributes } from 'react';
import { YearPicker } from './YearPicker.js';

type YearOfBirthPickerElement = Omit<HTMLInputElement, 'onChange' | 'value'> & {
  onChange: (event: ChangeEvent<YearOfBirthPickerElement>) => void;
  value?: number;
};

export type YearOfBirthPickerProps = Omit<
  InputHTMLAttributes<YearOfBirthPickerElement>,
  'type' | 'autoFocus' | 'min' | 'max' | 'placeholder'
> & {
  destructive?: boolean;
  max?: number;
  min?: number;
  value?: number;
};

export const YearOfBirthPicker = ({
  ref,
  className,
  destructive,
  disabled,
  onChange,
  ...props
}: YearOfBirthPickerProps & { ref?: React.Ref<YearOfBirthPickerElement> }) => (
  <YearPicker
    ref={ref}
    {...props}
    formatValue={(value) => `Born in ${value}`}
    inputPlaceholder="Enter year"
    placeholder="Select birth year"
  />
);

YearOfBirthPicker.displayName = 'YearOfBirthPicker';
