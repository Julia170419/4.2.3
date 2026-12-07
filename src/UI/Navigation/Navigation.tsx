import { Pagination } from '@mantine/core';
import type { NavigationProps } from '../../types'

export function Navigation({ total, currentPage, onPageChange, ...props }: NavigationProps) {
  return <Pagination 
  total={total} 
  value={currentPage}
  onChange={onPageChange}
  withEdges 
  {...props} />;
}