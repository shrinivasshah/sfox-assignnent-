import React, { ReactNode } from 'react';

interface ModalContentProps {
  children: ReactNode;
}

export const ModalContent: React.FC<ModalContentProps> = ({ children }) => {
  return <div className="p-6">{children}</div>;
};
