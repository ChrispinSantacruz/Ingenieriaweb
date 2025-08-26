export function createReportsView(): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  const h = document.createElement('h1');
  h.className = 'text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2';
  h.textContent = 'Reports';
  wrap.appendChild(h);

  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4';

  for (let i = 1; i <= 6; i++) {
    const card = document.createElement('div');
    card.className = 'rounded-xl bg-white dark:bg-slate-800 shadow p-6 flex flex-col gap-2 border border-slate-200 dark:border-slate-700';
    const title = document.createElement('div');
    title.className = 'font-semibold text-slate-800 dark:text-slate-100';
    title.textContent = `Reporte #${i}`;
    const desc = document.createElement('div');
    desc.className = 'text-slate-600 dark:text-slate-300';
    desc.textContent = 'Descripción del reporte.';
    card.append(title, desc);
    grid.appendChild(card);
  }

  wrap.appendChild(grid);
  return wrap;
}
