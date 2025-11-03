import React from 'react';
import { X, AlertCircle, ExternalLink } from 'lucide-react';

interface ErrorAlertProps {
  error: string;
  onClear: () => void;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ error, onClear }) => {
  return (
    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <div className="flex items-start">
        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm text-red-800">{error}</p>
          {error.includes('not installed') && (
            <a
              href="https://metamask.io/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-red-600 hover:text-red-700 font-medium mt-2 inline-flex items-center"
            >
              Install MetaMask
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          )}
        </div>
        <button
          onClick={onClear}
          className="text-red-600 hover:text-red-700 ml-2"
          aria-label="Dismiss error"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
