import { describe, it, expect } from 'vitest';
import { walletReducer, initialWalletState, WalletState } from '../walletReducer';
import {
  OPEN_MODAL,
  CLOSE_MODAL,
  START_LOADING,
  CONNECT_SUCCESS,
  CONNECT_ERROR,
  DISCONNECT,
  CLEAR_ERROR,
  RESTORE_FROM_STORAGE,
  UPDATE_ACCOUNT,
} from '../walletActions';

describe('walletReducer', () => {
  it('should return initial state', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const state = walletReducer(initialWalletState, { type: 'UNKNOWN' } as any);
    expect(state).toEqual(initialWalletState);
  });

  describe('OPEN_MODAL action', () => {
    it('should set isModalOpen to true and clear error', () => {
      const state = walletReducer(initialWalletState, { type: OPEN_MODAL });
      expect(state.isModalOpen).toBe(true);
      expect(state.error).toBeNull();
    });

    it('should preserve other state values', () => {
      const currentState: WalletState = {
        ...initialWalletState,
        connected: true,
        address: '0x123',
      };
      const state = walletReducer(currentState, { type: OPEN_MODAL });
      expect(state.connected).toBe(true);
      expect(state.address).toBe('0x123');
    });
  });

  describe('CLOSE_MODAL action', () => {
    it('should set isModalOpen to false', () => {
      const currentState: WalletState = {
        ...initialWalletState,
        isModalOpen: true,
      };
      const state = walletReducer(currentState, { type: CLOSE_MODAL });
      expect(state.isModalOpen).toBe(false);
    });
  });

  describe('START_LOADING action', () => {
    it('should set isLoading to true and clear error', () => {
      const state = walletReducer(initialWalletState, { type: START_LOADING });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('CONNECT_SUCCESS action', () => {
    it('should set connected to true and store address', () => {
      const address = '0x1234567890123456789012345678901234567890';
      const state = walletReducer(initialWalletState, {
        type: CONNECT_SUCCESS,
        payload: address,
      });
      expect(state.connected).toBe(true);
      expect(state.address).toBe(address);
      expect(state.isLoading).toBe(false);
      expect(state.isModalOpen).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('CONNECT_ERROR action', () => {
    it('should set error message and set isLoading to false', () => {
      const errorMsg = 'MetaMask is not installed';
      const state = walletReducer(initialWalletState, {
        type: CONNECT_ERROR,
        payload: errorMsg,
      });
      expect(state.error).toBe(errorMsg);
      expect(state.isLoading).toBe(false);
      expect(state.connected).toBe(false);
    });
  });

  describe('DISCONNECT action', () => {
    it('should reset connected state and address', () => {
      const currentState: WalletState = {
        connected: true,
        address: '0x1234567890123456789012345678901234567890',
        error: 'Some error',
        isLoading: false,
        isModalOpen: true,
      };
      const state = walletReducer(currentState, { type: DISCONNECT });
      expect(state.connected).toBe(false);
      expect(state.address).toBeNull();
      expect(state.error).toBeNull();
      expect(state.isModalOpen).toBe(true); // Modal state preserved
    });
  });

  describe('CLEAR_ERROR action', () => {
    it('should set error to null', () => {
      const currentState: WalletState = {
        ...initialWalletState,
        error: 'Some error message',
      };
      const state = walletReducer(currentState, { type: CLEAR_ERROR });
      expect(state.error).toBeNull();
    });

    it('should preserve other state values', () => {
      const currentState: WalletState = {
        connected: true,
        address: '0x123',
        error: 'Error',
        isLoading: true,
        isModalOpen: false,
      };
      const state = walletReducer(currentState, { type: CLEAR_ERROR });
      expect(state.connected).toBe(true);
      expect(state.address).toBe('0x123');
      expect(state.isLoading).toBe(true);
      expect(state.isModalOpen).toBe(false);
    });
  });

  describe('RESTORE_FROM_STORAGE action', () => {
    it('should set connected to true and restore address', () => {
      const address = '0x1234567890123456789012345678901234567890';
      const state = walletReducer(initialWalletState, {
        type: RESTORE_FROM_STORAGE,
        payload: address,
      });
      expect(state.connected).toBe(true);
      expect(state.address).toBe(address);
    });
  });

  describe('UPDATE_ACCOUNT action', () => {
    it('should update the address', () => {
      const currentState: WalletState = {
        ...initialWalletState,
        connected: true,
        address: '0x1111111111111111111111111111111111111111',
      };
      const newAddress = '0x2222222222222222222222222222222222222222';
      const state = walletReducer(currentState, {
        type: UPDATE_ACCOUNT,
        payload: newAddress,
      });
      expect(state.address).toBe(newAddress);
      expect(state.connected).toBe(true);
    });
  });
});
