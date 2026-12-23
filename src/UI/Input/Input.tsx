import { TextInput, Select,  type SelectProps } from '@mantine/core';
import type { InputProps } from '../../types';

export function Input ({ placeholder, leftSection, ...props }: InputProps) {
  return <TextInput
        leftSectionPointerEvents="none"
        leftSection={leftSection}
        placeholder={placeholder} 
        {...props}
      />
}

export function InputSelect({ leftSection, data, ...props }: SelectProps) {
  return (
    <Select
      leftSection={leftSection}
      leftSectionPointerEvents="none"
      data={data}
      {...props}
    />
  );
}