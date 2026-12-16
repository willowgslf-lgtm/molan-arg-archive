type FilterRoot = HTMLElement;

function initFilter(root: FilterRoot) {
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-filter-item]'));
  const searchInput = root.querySelector<HTMLInputElement>('[data-filter-search]');
  const selects = Array.from(root.querySelectorAll<HTMLSelectElement>('[data-filter-key]'));
  const countNode = root.querySelector<HTMLElement>('[data-filter-count]');
  const emptyNode = root.querySelector<HTMLElement>('[data-filter-empty]');
  const fixedTypes = (root.dataset.includeTypes ?? '')
    .split(',')
    .map((type) => type.trim())
    .filter(Boolean);

  const params = new URLSearchParams(window.location.search);
  const queryFromUrl = params.get('q');
  if (searchInput && queryFromUrl) {
    searchInput.value = queryFromUrl;
  }

  function applyFilters() {
    const keyword = (searchInput?.value ?? '').trim().toLowerCase();
    const activeValues = new Map<string, string>();

    selects.forEach((select) => {
      if (select.value && select.value !== 'all') {
        activeValues.set(select.dataset.filterKey ?? '', select.value);
      }
    });

    let visibleCount = 0;

    items.forEach((item) => {
      const searchable = (item.dataset.search ?? '').toLowerCase();
      const matchesKeyword = !keyword || searchable.includes(keyword);
      const matchesSelects = Array.from(activeValues.entries()).every(([key, value]) => {
        return item.dataset[key] === value;
      });
      const matchesFixedType = fixedTypes.length === 0 || fixedTypes.includes(item.dataset.type ?? '');
      const visible = matchesKeyword && matchesSelects && matchesFixedType;
      item.hidden = !visible;
      item.style.display = visible ? '' : 'none';
      if (visible) visibleCount += 1;
    });

    if (countNode) {
      countNode.textContent = `显示 ${visibleCount} / ${items.length} 条`;
    }

    if (emptyNode) {
      emptyNode.hidden = visibleCount !== 0;
    }
  }

  searchInput?.addEventListener('input', applyFilters);
  selects.forEach((select) => select.addEventListener('change', applyFilters));
  applyFilters();
}

document.querySelectorAll<HTMLElement>('[data-filter-root]').forEach(initFilter);
