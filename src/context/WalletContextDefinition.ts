import { createContext } from 'react';

export interface WalletContextType {
  connected: boolean;
  address: string | null;
  error: string | null;
  isLoading: boolean;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  clearError: () => void;
}

export const WalletContext = createContext<WalletContextType | undefined>(undefined);
