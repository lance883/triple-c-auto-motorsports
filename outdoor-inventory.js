async function loadInventory() {
  const status = document.querySelector('#status');
  const search = document.querySelector('#search');
  const products = document.querySelector('#products');
  try {
    const response = await fetch('outdoor-inventory-data.json');
    if (!response.ok) throw new Error('Inventory unavailable');
    const catalog = await response.json();
    const items = catalog[document.body.dataset.category];
    function render() {
      const query = search.value.trim().toLowerCase();
      const matches = items.filter(item => [item.name, item.description].join(' ').toLowerCase().includes(query));
      products.replaceChildren();
      for (const item of matches) {
        const card = document.createElement('article');
        const title = document.createElement('h2');
        title.textContent = item.name;
        card.append(title);
        for (const value of [item.description, Number.isFinite(item.price) ? item.price.toLocaleString('en-US', {style:'currency',currency:'USD'}) : '']) {
          if (value) {
            const line = document.createElement('p');
            line.textContent = value;
            card.append(line);
          }
        }
        products.append(card);
      }
      status.textContent = !items.length ? 'Inventory coming soon. No items are listed yet.' : matches.length ? matches.length + (matches.length === 1 ? ' item' : ' items') : 'No items match your search.';
    }
    document.querySelector('#search-box').hidden = !items.length;
    search.addEventListener('input', render);
    render();
  } catch {
    status.textContent = 'Inventory could not be loaded. Please refresh to try again.';
  }
}
loadInventory();
