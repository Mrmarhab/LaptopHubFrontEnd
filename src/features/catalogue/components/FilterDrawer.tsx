import React from 'react';
import { Drawer } from '@/shared/ui/Drawer';

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({ open, onClose, children }) => {
  return (
    <Drawer open={open} onClose={onClose} title="Filter Laptops" side="left">
      {children}
    </Drawer>
  );
};
