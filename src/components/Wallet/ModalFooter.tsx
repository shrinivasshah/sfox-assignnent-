import React from 'react';
import { LogOut } from 'lucide-react';

interface ModalFooterProps {
  onDone: () => void;
  onDisconnect?: () => void;
  label?: string;
  showDisconnect?: boolean;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({ 
  onDone, 
  onDisconnect,
  label = 'Done',
  showDisconnect = true,
}) => {
  const handleDisconnect = () => {
    onDisconnect?.();
    onDone();
  };

  return (
    <div className="border-t border-gray-200 p-6 bg-gray-50 rounded-b-xl space-y-3">
      <button
        onClick={onDone}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
      >
        {label}
      </button>
      {showDisconnect && onDisconnect && (
        <button
          onClick={handleDisconnect}
          className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2 border border-red-200"
        >
          <LogOut className="w-4 h-4" />
          Disconnect Wallet
        </button>
      )}
    </div>
  );
};
