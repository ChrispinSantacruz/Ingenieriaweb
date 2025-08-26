type Ctx = { contentRoot: HTMLElement };

export function registerRoutes(ctx: Ctx) {
  const routes: Record<string, () => Promise<HTMLElement>> = {
    dashboard: async () => (await import('../views/DashboardView')).createDashboardView(),
    reports: async () => (await import('../views/ReportsView')).createReportsView(),
    settings: async () => (await import('../views/SettingsView')).createSettingsView(),
  };

  async function navigate(route: string) {
    const factory = routes[route] ?? routes['dashboard'];
    const loader = document.createElement('div');
    loader.className = 'text-slate-500 dark:text-slate-400';
    loader.textContent = 'Cargando…';
    ctx.contentRoot.replaceChildren(loader);
    const view = await factory();
    ctx.contentRoot.replaceChildren(view);
  }

  document.addEventListener('click', async (ev) => {
    const target = ev.target as HTMLElement | null;
    const item = target?.closest('[data-route]') as HTMLElement | null;
    if (!item) return;
    ev.preventDefault();
    const route = item.getAttribute('data-route') || 'dashboard';
    await navigate(route);
    document
      .querySelectorAll('[data-route][aria-selected="true"]')
      .forEach((n) => n.setAttribute('aria-selected', 'false'));
    item.setAttribute('aria-selected', 'true');
    document
      .querySelectorAll('[data-route]')
      .forEach((n) => n.removeAttribute('aria-current'));
    item.setAttribute('aria-current', 'page');
  });

  navigate('dashboard');
}
