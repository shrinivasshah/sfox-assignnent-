import React from 'react';
import { useWallet } from '../../hooks/useWallet';
import { useWalletDetection } from '../../hooks/useWalletDetection';
import { ModalBackdrop, ModalContainer } from './ModalBackdrop';
import { ModalHeader } from './ModalHeader';
import { ModalContent } from './ModalContent';
import { ModalFooter } from './ModalFooter';
import { ErrorAlert } from './ErrorAlert';
import { ConnectedAccount } from './ConnectedAccount';
import { WalletDetection } from './WalletDetection';
import { LoadingState } from './LoadingState';

export const WalletModal: React.FC = () => {
  const {
    isModalOpen,
    closeModal,
    connectWallet,
    disconnectWallet,
    isLoading,
    address,
    error,
    connected,
    clearError,
  } = useWallet();

  const { isMetaMaskAvailable, isCheckingWallets } = useWalletDetection();

  if (!isModalOpen) {
    return null;
  }

  const modalTitle = connected ? 'Wallet Connected' : 'Connect Wallet';

  return (
    <>
      <ModalBackdrop onClick={closeModal} />

      <ModalContainer>
        <ModalHeader title={modalTitle} onClose={closeModal} />

        <ModalContent>
          {error && <ErrorAlert error={error} onClear={clearError} />}
          {isLoading && <LoadingState message="Connecting to MetaMask..." />}
          {connected && address && !isLoading && (
            <>
              <ConnectedAccount address={address} />
            </>
          )}
          {!connected && !isLoading && (
            <WalletDetection
              isCheckingWallets={isCheckingWallets}
              isMetaMaskAvailable={isMetaMaskAvailable}
              isLoading={isLoading}
              isConnected={connected}
              onConnect={connectWallet}
            />
          )}
        </ModalContent>

        {connected && <ModalFooter onDone={closeModal} onDisconnect={disconnectWallet} />}
      </ModalContainer>
    </>
  );
};
