export function createNavbar(): HTMLElement {
  const header = document.createElement('header');
  header.className = 'h-14 sticky top-0 z-10 bg-white/70 dark:bg-slate-900/60 backdrop-blur border-b border-slate-200 dark:border-slate-800';

  const container = document.createElement('div');
  container.className = 'container mx-auto px-4 h-full flex items-center justify-between';

  const left = document.createElement('div');
  left.className = 'flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100';
  const logo = document.createElement('div');
  logo.className = 'inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-white';
  logo.textContent = 'U';
  const brand = document.createElement('span');
  brand.textContent = 'UCC Tailwind App';
  left.append(logo, brand);

  const right = document.createElement('div');
  right.className = 'flex items-center gap-2';

  // Búsqueda
  const searchForm = document.createElement('form');
  searchForm.className = 'relative';
  searchForm.setAttribute('role', 'search');
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.placeholder = 'Buscar…';
  searchInput.className = 'px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 focus-within:ring-2 focus-within:ring-emerald-500 outline-none';
  searchForm.appendChild(searchInput);
  right.appendChild(searchForm);

  // Botón hamburguesa para sidebar en móviles
  const menuBtn = document.createElement('button');
  menuBtn.type = 'button';
  menuBtn.className = 'md:hidden px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500';
  menuBtn.setAttribute('aria-label', 'Abrir menú lateral');
  menuBtn.innerHTML = `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
  menuBtn.addEventListener('click', () => {
    const sidebar = document.querySelector('aside');
    if (sidebar) {
      sidebar.classList.toggle('hidden');
      sidebar.classList.toggle('absolute');
      sidebar.classList.toggle('top-14');
      sidebar.classList.toggle('left-0');
      sidebar.classList.toggle('z-20');
      sidebar.classList.toggle('w-full');
      sidebar.classList.toggle('md:w-[240px]');
      sidebar.classList.toggle('bg-white');
      sidebar.classList.toggle('dark:bg-slate-900');
      sidebar.classList.toggle('border-r');
      sidebar.classList.toggle('border-slate-200');
      sidebar.classList.toggle('dark:border-slate-800');
      // Cierra al hacer click fuera
      function closeSidebar(ev: MouseEvent) {
        if (sidebar && !sidebar.contains(ev.target as Node) && !menuBtn.contains(ev.target as Node)) {
          sidebar.classList.add('hidden');
          document.removeEventListener('mousedown', closeSidebar);
        }
      }
      document.addEventListener('mousedown', closeSidebar);
    }
  });
  right.appendChild(menuBtn);

  // Persistencia de tema en localStorage
  function setTheme(dark: boolean) {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }
  // Leer preferencia al iniciar
  if (localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }

  const darkBtn = document.createElement('button');
  darkBtn.type = 'button';
  darkBtn.id = 'toggle-dark';
  darkBtn.className = 'px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 transition';
  darkBtn.textContent = 'Tema';
  darkBtn.addEventListener('click', () => {
    setTheme(!document.documentElement.classList.contains('dark'));
  });

  right.append(darkBtn);
  container.append(left, right);
  header.appendChild(container);
  return header;
}
