import { EthereumProvider } from './types';


export const isEthereumAvailable = (): boolean => {
  return typeof window !== 'undefined' && !!window.ethereum;
};

export const getEthereumProvider = (): EthereumProvider | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.ethereum || null;
};

export const requestAccounts = async (): Promise<string[]> => {
  const provider = getEthereumProvider();
  if (!provider) {
    throw new Error('Ethereum provider not available');
  }

  const accounts = await provider.request({
    method: 'eth_requestAccounts',
  });

  if (!Array.isArray(accounts)) {
    throw new Error('Invalid response from eth_requestAccounts');
  }

  return accounts as string[];
};

export const handleConnectionError = (err: unknown): string => {
  let errorMessage = 'Failed to connect wallet. Please try again.';

  if (err instanceof Error) {
    // Handle user rejection
    if (err.message.includes('User rejected') || err.message.includes('user rejected')) {
      errorMessage = 'Connection request was rejected. Please try again.';
    } else if (err.message) {
      errorMessage = err.message;
    }
  }

  return errorMessage;
};

export const saveWalletAddress = (address: string): void => {
  localStorage.setItem('walletAddress', address);
};

export const getStoredWalletAddress = (): string | null => {
  return localStorage.getItem('walletAddress');
};

export const clearStoredWalletAddress = (): void => {
  localStorage.removeItem('walletAddress');
};

export const setupEthereumListeners = (
  onAccountsChanged: (accounts: string[]) => void,
  onChainChanged: () => void
): (() => void) => {
  const provider = getEthereumProvider();
  if (!provider) {
    return () => {};
  }

  const handleAccountsChanged = (accounts: unknown) => {
    const accountList = accounts as string[];
    onAccountsChanged(accountList);
  };

  const handleChainChanged = () => {
    onChainChanged();
  };

  provider.on('accountsChanged', handleAccountsChanged);
  provider.on('chainChanged', handleChainChanged);

  return () => {
    provider.removeListener('accountsChanged', handleAccountsChanged);
    provider.removeListener('chainChanged', handleChainChanged);
  };
};
