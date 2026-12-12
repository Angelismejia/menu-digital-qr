import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { CART_KEY, CUSTOMER_KEY } from './hooks/useCart';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('No se encontró el contenedor #root');

createRoot(container).render(
  <StrictMode>
    <ErrorBoundary storageKeys={[CART_KEY, CUSTOMER_KEY]}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
