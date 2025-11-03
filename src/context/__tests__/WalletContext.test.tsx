import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import React from 'react';
import { WalletProvider } from '../WalletContext';
import { useWallet } from '../../hooks/useWallet';

// Mock the external utilities and hooks
vi.mock('../../hooks/useWalletPersistence');
vi.mock('../../hooks/useEthereumListeners');
vi.mock('../../utils/ethereum', () => ({
  requestAccounts: vi.fn(),
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  handleConnectionError: vi.fn((_err: unknown) => 'Connection error'),
  saveWalletAddress: vi.fn(),
  getEthereumProvider: vi.fn(() => true),
}));

// Test component that uses the wallet context
const TestComponent: React.FC = () => {
  const wallet = useWallet();
  return (
    <div>
      <div data-testid="connected">{wallet.connected ? 'Connected' : 'Disconnected'}</div>
      <div data-testid="address">{wallet.address || 'No address'}</div>
      <div data-testid="error">{wallet.error || 'No error'}</div>
      <div data-testid="loading">{wallet.isLoading ? 'Loading' : 'Not loading'}</div>
      <div data-testid="modal">{wallet.isModalOpen ? 'Modal open' : 'Modal closed'}</div>
      <button onClick={wallet.openModal} data-testid="open-modal">
        Open Modal
      </button>
      <button onClick={wallet.closeModal} data-testid="close-modal">
        Close Modal
      </button>
      <button onClick={wallet.connectWallet} data-testid="connect">
        Connect
      </button>
      <button onClick={wallet.disconnectWallet} data-testid="disconnect">
        Disconnect
      </button>
      <button onClick={wallet.clearError} data-testid="clear-error">
        Clear Error
      </button>
    </div>
  );
};

describe('WalletProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render children', () => {
    render(
      <WalletProvider>
        <div>Test Child</div>
      </WalletProvider>
    );
    expect(screen.getByText('Test Child')).toBeInTheDocument();
  });

  it('should provide initial wallet state', () => {
    render(
      <WalletProvider>
        <TestComponent />
      </WalletProvider>
    );
    expect(screen.getByTestId('connected')).toHaveTextContent('Disconnected');
    expect(screen.getByTestId('address')).toHaveTextContent('No address');
    expect(screen.getByTestId('error')).toHaveTextContent('No error');
    expect(screen.getByTestId('loading')).toHaveTextContent('Not loading');
    expect(screen.getByTestId('modal')).toHaveTextContent('Modal closed');
  });

  it('should open modal', async () => {
    const user = userEvent.setup();
    render(
      <WalletProvider>
        <TestComponent />
      </WalletProvider>
    );
    const openButton = screen.getByTestId('open-modal');
    await user.click(openButton);
    await waitFor(() => {
      expect(screen.getByTestId('modal')).toHaveTextContent('Modal open');
    });
  });

  it('should close modal', async () => {
    const user = userEvent.setup();
    render(
      <WalletProvider>
        <TestComponent />
      </WalletProvider>
    );
    const openButton = screen.getByTestId('open-modal');
    await user.click(openButton);
    await waitFor(() => {
      expect(screen.getByTestId('modal')).toHaveTextContent('Modal open');
    });

    const closeButton = screen.getByTestId('close-modal');
    await user.click(closeButton);
    await waitFor(() => {
      expect(screen.getByTestId('modal')).toHaveTextContent('Modal closed');
    });
  });

  it('should disconnect wallet', async () => {
    const user = userEvent.setup();
    render(
      <WalletProvider>
        <TestComponent />
      </WalletProvider>
    );

    const disconnectButton = screen.getByTestId('disconnect');
    await user.click(disconnectButton);
    await waitFor(() => {
      expect(screen.getByTestId('connected')).toHaveTextContent('Disconnected');
      expect(screen.getByTestId('address')).toHaveTextContent('No address');
    });
  });

  it('should clear error', async () => {
    const user = userEvent.setup();
    render(
      <WalletProvider>
        <TestComponent />
      </WalletProvider>
    );

    const clearErrorButton = screen.getByTestId('clear-error');
    await user.click(clearErrorButton);
    await waitFor(() => {
      expect(screen.getByTestId('error')).toHaveTextContent('No error');
    });
  });
});
