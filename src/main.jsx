/**
 * main.jsx
 * Application entry point.
 * Wraps the App component with:
 * - React.StrictMode for development warnings
 * - Redux Provider for global state management
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store/store';
import App from './App';
import './index.css';

// Mount the React application to the DOM
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
