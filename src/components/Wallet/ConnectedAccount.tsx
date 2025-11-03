import React from 'react';

interface ConnectedAccountProps {
  address: string;
}

export const ConnectedAccount: React.FC<ConnectedAccountProps> = ({ address }) => {
  const formatAddress = (addr: string) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
      <p className="text-sm text-emerald-700 font-medium mb-3">Wallet Connected</p>
      
      <div className="flex items-center mb-4">
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 32 32'%3E%3Cpath fill='%23E17055' d='M2 8l12.76-6.5 14.5 6.5-12.5 6.5z'/%3E%3Cpath fill='%23E17055' d='M2 16l12.76 6.5 14.5-6.5-12.5-6.5z'/%3E%3Cpath fill='%23E17055' d='M16.76 24.5l-14.5-6.5v6.5l14.5 6.5 14.5-6.5v-6.5z'/%3E%3C/svg%3E"
          alt="MetaMask"
          className="w-5 h-5 mr-2"
        />
        <p className="text-sm font-semibold text-emerald-900">MetaMask</p>
      </div>

      <p className="text-xs text-emerald-600 font-medium mb-2">Address</p>
      <p className="text-lg font-mono text-emerald-900">{formatAddress(address)}</p>
      <p className="text-xs text-emerald-600 mt-2 break-all">{address}</p>
    </div>
  );
};
