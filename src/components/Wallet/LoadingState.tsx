import React from 'react';
import { Loader } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Connecting to MetaMask...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader className="w-10 h-10 text-blue-600 animate-spin mb-4" />
      <p className="text-gray-700 font-medium text-center">{message}</p>
    </div>
  );
};
