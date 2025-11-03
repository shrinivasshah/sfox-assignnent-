import { useEffect } from 'react';
import {
  getEthereumProvider,
  setupEthereumListeners,
  saveWalletAddress,
  clearStoredWalletAddress,
} from '../utils/ethereum';


export const useEthereumListeners = (
  address: string | null,
  onAccountsChanged: (newAddress: string) => void,
  onAccountDisconnected: () => void,
  onChainChanged?: () => void
): void => {
  useEffect(() => {
    if (!getEthereumProvider()) {
      return;
    }

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        onAccountDisconnected();
        clearStoredWalletAddress();
      } else if (accounts[0] !== address) {
        onAccountsChanged(accounts[0]);
        saveWalletAddress(accounts[0]);
      }
    };

    const handleChainChanged = () => {
      onChainChanged?.();
      console.log('Chain changed, refreshing connection');
    };

    const cleanup = setupEthereumListeners(handleAccountsChanged, handleChainChanged);

    return cleanup;
  }, [address, onAccountsChanged, onAccountDisconnected, onChainChanged]);
};
