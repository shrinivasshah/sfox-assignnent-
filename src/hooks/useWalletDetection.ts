import { useEffect, useState } from 'react';

interface UseWalletDetectionReturn {
  isMetaMaskAvailable: boolean;
  isCheckingWallets: boolean;
}

export const useWalletDetection = (): UseWalletDetectionReturn => {
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false);
  const [isCheckingWallets, setIsCheckingWallets] = useState(true);

  useEffect(() => {
    // Check if MetaMask or other wallets are available
    const checkAvailableWallets = () => {
      console.log('[WalletDetection] Checking available wallets...');
      setIsCheckingWallets(true);
      if (typeof window !== 'undefined' && window.ethereum) {
        console.log('[WalletDetection] MetaMask detected', {
          isMetaMask: window.ethereum.isMetaMask,
          provider: typeof window.ethereum,
        });
        setIsMetaMaskAvailable(true);
      } else {
        console.log('[WalletDetection] MetaMask not detected');
        setIsMetaMaskAvailable(false);
      }
      setIsCheckingWallets(false);
    };

    // Small delay to allow MetaMask to inject
    const timer = setTimeout(checkAvailableWallets, 100);

    // Listen for provider changes (e.g., MetaMask gets installed)
    const handleProviderChange = () => {
      console.log('[WalletDetection] Provider changed event fired');
      checkAvailableWallets();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('ethereum#initialized', handleProviderChange);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('ethereum#initialized', handleProviderChange);
      };
    }

    return () => clearTimeout(timer);
  }, []);

  return { isMetaMaskAvailable, isCheckingWallets };
};
