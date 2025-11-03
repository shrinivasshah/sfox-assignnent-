import React, { useReducer, useCallback, ReactNode } from 'react';
import { WalletContext, WalletContextType } from './WalletContextDefinition';
import { walletReducer, initialWalletState } from './walletReducer';
import {
  START_LOADING,
  CONNECT_SUCCESS,
  CONNECT_ERROR,
  DISCONNECT,
  CLEAR_ERROR,
  OPEN_MODAL,
  CLOSE_MODAL,
  RESTORE_FROM_STORAGE,
  UPDATE_ACCOUNT,
} from './walletActions';
import {
  requestAccounts,
  handleConnectionError,
  saveWalletAddress,
  getEthereumProvider,
} from '../utils/ethereum';
import { useWalletPersistence, useEthereumListeners } from '../hooks';

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(walletReducer, initialWalletState);

    const clearError = useCallback(() => {
        dispatch({ type: CLEAR_ERROR });
    }, []);

    const openModal = useCallback(() => {
        dispatch({ type: OPEN_MODAL });
    }, []);

    const closeModal = useCallback(() => {
        dispatch({ type: CLOSE_MODAL });
    }, []);

    const connectWallet = useCallback(async () => {
        dispatch({ type: START_LOADING });
        console.log('[Wallet] Starting connection attempt...');

        try {
            if (!getEthereumProvider()) {
                const msg = 'MetaMask is not installed. Please install the MetaMask extension.';
                console.error('[Wallet] Error:', msg);
                dispatch({
                    type: CONNECT_ERROR,
                    payload: msg,
                });
                return;
            }

            console.log('[Wallet] MetaMask detected, requesting accounts...');

            // Request account access using Ethereum utility
            const accounts = await requestAccounts();

            console.log('[Wallet] Response received:', { accounts });

            if (accounts.length > 0) {
                const selectedAddress = accounts[0];
                console.log('[Wallet] Connection successful:', selectedAddress);
                dispatch({ type: CONNECT_SUCCESS, payload: selectedAddress });

                // Store in localStorage for persistence
                saveWalletAddress(selectedAddress);
            } else {
                const msg = 'No accounts returned from MetaMask';
                console.error('[Wallet] Error:', msg);
                dispatch({
                    type: CONNECT_ERROR,
                    payload: msg,
                });
            }
        } catch (err: unknown) {
            console.error('[Wallet] Exception caught:', err);
            const errorMessage = handleConnectionError(err);
            console.error('[Wallet] Dispatching error:', errorMessage);
            dispatch({ type: CONNECT_ERROR, payload: errorMessage });
        }
    }, []);

    const disconnectWallet = useCallback(() => {
        dispatch({ type: DISCONNECT });
    }, []);

    // Handle wallet persistence (restore from localStorage)
    useWalletPersistence(
        useCallback((address: string) => {
            dispatch({ type: RESTORE_FROM_STORAGE, payload: address });
        }, [])
    );

    // Handle Ethereum event listeners (account/chain changes)
    useEthereumListeners(
        state.address,
        useCallback((newAddress: string) => {
            dispatch({ type: UPDATE_ACCOUNT, payload: newAddress });
        }, []),
        useCallback(() => {
            dispatch({ type: DISCONNECT });
        }, []),
        useCallback(() => {
            // Chain changed - refresh connection
            console.log('Chain changed, refreshing connection');
        }, [])
    );

    const value: WalletContextType = {
        connected: state.connected,
        address: state.address,
        error: state.error,
        isLoading: state.isLoading,
        isModalOpen: state.isModalOpen,
        openModal,
        closeModal,
        connectWallet,
        disconnectWallet,
        clearError,
    };

    return (
        <WalletContext.Provider value={value}>
            {children}
        </WalletContext.Provider>
    );
};

