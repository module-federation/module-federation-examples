import React from 'react';
import ErrorBoundary from './ErrorBoundary';

const RemoteButton = React.lazy(() => import('Remote/Button'));

const App = () => {
  return (
    <div>
      <h1>Host app</h1>
      <ErrorBoundary>
        <React.Suspense fallback="Loading button...">
          <RemoteButton name="host-button">Remote button</RemoteButton>
        </React.Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default App;
