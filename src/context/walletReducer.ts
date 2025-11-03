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
  WalletAction,
} from './walletActions';
export interface WalletState {
  connected: boolean;
  address: string | null;
  error: string | null;
  isLoading: boolean;
  isModalOpen: boolean;
}

export type { WalletAction };

export const initialWalletState: WalletState = {
  connected: false,
  address: null,
  error: null,
  isLoading: false,
  isModalOpen: false,
};

export const walletReducer = (
  state: WalletState,
  action: WalletAction
): WalletState => {
  switch (action.type) {
    case OPEN_MODAL:
      return { ...state, isModalOpen: true, error: null };

    case CLOSE_MODAL:
      return { ...state, isModalOpen: false };

    case START_LOADING:
      return { ...state, isLoading: true, error: null };

    case CONNECT_SUCCESS:
      return {
        ...state,
        connected: true,
        address: action.payload,
        isLoading: false,
        isModalOpen: true,
        error: null,
      };

    case CONNECT_ERROR:
      return { ...state, error: action.payload, isLoading: false };

    case DISCONNECT:
      return { ...state, connected: false, address: null, error: null };

    case CLEAR_ERROR:
      return { ...state, error: null };

    case RESTORE_FROM_STORAGE:
      return { ...state, connected: true, address: action.payload };

    case UPDATE_ACCOUNT:
      return { ...state, address: action.payload };

    default:
      return state;
  }
};
