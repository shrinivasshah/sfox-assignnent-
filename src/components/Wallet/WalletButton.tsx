import React from 'react';
import { Loader } from 'lucide-react';

interface WalletButtonProps {
  isLoading: boolean;
  isConnected: boolean;
  onConnect: () => void;
}

export const WalletButton: React.FC<WalletButtonProps> = ({
  isLoading,
  isConnected,
  onConnect,
}) => {
  return (
    <button
      onClick={onConnect}
      disabled={isLoading || isConnected}
      className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between ${
        isConnected
          ? 'border-emerald-300 bg-emerald-50 cursor-not-allowed'
          : isLoading
          ? 'border-gray-200 bg-gray-50 cursor-wait'
          : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50 cursor-pointer'
      }`}
    >
      <div className="flex items-center">
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath fill='%23E17055' d='M2 8l12.76-6.5 14.5 6.5-12.5 6.5z'/%3E%3Cpath fill='%23E17055' d='M2 16l12.76 6.5 14.5-6.5-12.5-6.5z'/%3E%3Cpath fill='%23E17055' d='M16.76 24.5l-14.5-6.5v6.5l14.5 6.5 14.5-6.5v-6.5z'/%3E%3C/svg%3E"
          alt="MetaMask"
          className="w-8 h-8 mr-3"
        />
        <div className="text-left">
          <p className="font-semibold text-gray-900">
            {isConnected ? 'MetaMask (Connected)' : 'MetaMask'}
          </p>
          {!isConnected && (
            <p className="text-xs text-gray-500">Click to connect</p>
          )}
        </div>
      </div>
      {isLoading && (
        <Loader className="w-5 h-5 text-blue-600 animate-spin" />
      )}
      {isConnected && (
        <div className="w-2 h-2 bg-emerald-600 rounded-full" />
      )}
    </button>
  );
};
