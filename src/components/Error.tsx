/**
 * Error Component
 * Displays error messages
 */

import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorProps {
  message: string;
  onRetry?: () => void;
}

/**
 * Error display component
 * @param message - Error message to display
 * @param onRetry - Optional retry callback
 */
export const Error: React.FC<ErrorProps> = ({ message, onRetry }) => {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
      <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-red-800 dark:text-red-300 mb-2">
        Oops! Something went wrong
      </h3>
      <p className="text-red-600 dark:text-red-400 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

/**
 * Empty state component
 */
export const EmptyState: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 dark:text-gray-400 text-lg">{message}</p>
    </div>
  );
};

