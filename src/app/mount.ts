import { createNavbar } from '../components/Navbar.ts';
import { createSidebar } from '../components/Sidebar.ts';
import { createContent } from '../components/Content.ts';
import { registerRoutes } from './routes.ts';

export function mountApp(root: HTMLElement) {
  root.textContent = '';
  const page = document.createElement('div');
  page.className = 'min-h-screen bg-slate-50 dark:bg-slate-900 grid grid-rows-[56px,1fr]';

  const navbar = createNavbar();
  page.appendChild(navbar);

  const main = document.createElement('div');
  main.className = 'grid grid-cols-1 md:grid-cols-[240px_1fr] min-h-0 h-[calc(100vh-56px)] overflow-hidden';

  const sidebar = createSidebar();

  const contentWrap = document.createElement('div');
  contentWrap.className = 'bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full overflow-y-auto flex flex-col min-w-0 px-6 py-6';
  const contentInner = createContent();
  contentWrap.appendChild(contentInner);

  main.append(sidebar, contentWrap);
  page.appendChild(main);
  root.appendChild(page);

  registerRoutes({ contentRoot: contentInner });
}
