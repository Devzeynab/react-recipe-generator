/**
 * Main App Component
 * Root component
 */

import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Home } from './pages/Home';

/**
 * Root App component
 */
function App() {
  return (
    <ErrorBoundary>
      <Home />
    </ErrorBoundary>
  );
}

export default App;

