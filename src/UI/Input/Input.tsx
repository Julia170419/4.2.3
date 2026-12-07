import { TextInput, NativeSelect } from '@mantine/core';
import type { InputProps, InputSelectProps } from '../../types';

export function Input ({ placeholder, leftSection, ...props }: InputProps) {
  return <TextInput
        leftSectionPointerEvents="none"
        leftSection={leftSection}
        placeholder={placeholder} 
        {...props}
      />
}

export function InputSelect ({ leftSection, data, ...props }: InputSelectProps) {
  return <NativeSelect
        leftSection={leftSection}
        leftSectionPointerEvents="none"
        data={data}
        {...props}
      />
}