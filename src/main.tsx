import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import Content from './Content';
import './styles.css';
import './content.css';
import { routePath } from './sitePaths';

const pathname = routePath(window.location.pathname).replace(/\/+$/, '') || '/';
const page =
  pathname === '/content' || pathname.startsWith('/content/')
    ? <Content />
    : <App />;

createRoot(document.getElementById('root')!).render(
  <StrictMode>{page}</StrictMode>,
);
