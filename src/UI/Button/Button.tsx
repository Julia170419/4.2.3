import { Button } from '@mantine/core';
import type { ActionButtonProps } from '../../types';
import './style.scss'

export function ActionButton ({ text, img, ...props }: ActionButtonProps) {
  return (
      <Button rightSection={img} {...props}>{text}</Button>
  );
}