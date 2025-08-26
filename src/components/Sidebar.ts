export function createSidebar(): HTMLElement {
  const aside = document.createElement('aside');
  aside.className = 'hidden md:block w-full md:w-[240px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';

  const wrap = document.createElement('div');
  wrap.className = 'p-3 space-y-1';

  const items: Array<{ label: string; route: string }> = [
    { label: 'Dashboard', route: 'dashboard' },
    { label: 'Reports', route: 'reports' },
    { label: 'Settings', route: 'settings' },
  ];

  for (const { label, route } of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-route', route);
    if (route === 'dashboard') btn.setAttribute('aria-selected', 'true');
    btn.className = 'w-full text-left flex items-center justify-between rounded-lg px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 aria-selected:bg-emerald-50 dark:aria-selected:bg-emerald-900/30 aria-selected:text-emerald-700 dark:aria-selected:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500';
    btn.textContent = label;
    wrap.appendChild(btn);
  }

  aside.appendChild(wrap);
  return aside;
}
