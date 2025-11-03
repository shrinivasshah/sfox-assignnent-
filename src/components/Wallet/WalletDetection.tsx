import React from 'react';
import { Loader, AlertCircle, ExternalLink } from 'lucide-react';
import { WalletButton } from './WalletButton';

interface WalletDetectionProps {
  isCheckingWallets: boolean;
  isMetaMaskAvailable: boolean;
  isLoading: boolean;
  isConnected: boolean;
  onConnect: () => void;
}

export const WalletDetection: React.FC<WalletDetectionProps> = ({
  isCheckingWallets,
  isMetaMaskAvailable,
  isLoading,
  isConnected,
  onConnect,
}) => {
  // Checking Wallets State
  if (isCheckingWallets) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader className="w-6 h-6 text-blue-600 animate-spin" />
        <span className="ml-3 text-gray-600">Checking available wallets...</span>
      </div>
    );
  }

  // No Wallets Available State
  if (!isMetaMaskAvailable && !isConnected) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-yellow-800 mb-2">No Wallets Found</p>
            <p className="text-sm text-yellow-700 mb-3">
              No Web3 wallet extensions detected. Please install MetaMask to proceed.
            </p>
            <a
              href="https://metamask.io/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-yellow-600 hover:text-yellow-700 font-medium inline-flex items-center"
            >
              Install MetaMask
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Available Wallets List
  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-4">Available Wallets</p>
      <WalletButton
        isLoading={isLoading}
        isConnected={isConnected}
        onConnect={onConnect}
      />
    </div>
  );
};
