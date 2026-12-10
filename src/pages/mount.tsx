import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/standard.css';
import '@fontsource-variable/azeret-mono/wght.css';
import '../styles/tokens.css';
import '../styles/reset.css';
import '../styles/global.css';
import '../styles/sections.css';
import '../styles/pages.css';

/** Mounts a standalone page (/privacy, /app) with the same fonts and styles as the home page. */
export function mount(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>);
}
