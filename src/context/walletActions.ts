// Action type constants
export const OPEN_MODAL = 'OPEN_MODAL';
export const CLOSE_MODAL = 'CLOSE_MODAL';
export const START_LOADING = 'START_LOADING';
export const CONNECT_SUCCESS = 'CONNECT_SUCCESS';
export const CONNECT_ERROR = 'CONNECT_ERROR';
export const DISCONNECT = 'DISCONNECT';
export const CLEAR_ERROR = 'CLEAR_ERROR';
export const RESTORE_FROM_STORAGE = 'RESTORE_FROM_STORAGE';
export const UPDATE_ACCOUNT = 'UPDATE_ACCOUNT';

// Wallet action types
export type WalletAction =
  | { type: typeof OPEN_MODAL }
  | { type: typeof CLOSE_MODAL }
  | { type: typeof START_LOADING }
  | { type: typeof CONNECT_SUCCESS; payload: string }
  | { type: typeof CONNECT_ERROR; payload: string }
  | { type: typeof DISCONNECT }
  | { type: typeof CLEAR_ERROR }
  | { type: typeof RESTORE_FROM_STORAGE; payload: string }
  | { type: typeof UPDATE_ACCOUNT; payload: string };
