import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;
const staticFallback = document.getElementById('gh-static-app');
if (staticFallback) {
  staticFallback.remove();
}

createRoot(rootEl).render(<App />);
