import { useEffect, useCallback } from 'react';
import { getStoredWalletAddress } from '../utils/ethereum';

export const useWalletPersistence = (onRestore: (address: string) => void): void => {
  const restoreCallback = useCallback(onRestore, [onRestore]);

  useEffect(() => {
    const savedAddress = getStoredWalletAddress();
    if (savedAddress) {
      restoreCallback(savedAddress);
    }
  }, [restoreCallback]); // Only runs once on mount, restoreCallback is stable
};
