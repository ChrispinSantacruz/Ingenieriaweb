export function createDashboardView(): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'space-y-2';
  const h = document.createElement('h1');
  h.className = 'text-2xl font-bold text-slate-800 dark:text-slate-100';
  h.textContent = 'Dashboard';
  const p = document.createElement('p');
  p.className = 'text-slate-600 dark:text-slate-300';
  p.textContent = 'Bienvenido al panel general.';
  wrap.append(h, p);
  return wrap;
}
