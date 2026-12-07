import { createRoot, hydrateRoot } from 'react-dom/client';
import { ErrorBoundary } from '@/components/error-boundary';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const site = <ErrorBoundary><App /></ErrorBoundary>;

if (root.hasChildNodes()) {
  hydrateRoot(root, site);
} else {
  createRoot(root).render(site);
}
