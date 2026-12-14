export default async function decorate(block) {
  const resp = await fetch('/workshop-4/data.json');
  const json = await resp.json();
  const items = json.data;

  const isPaginated = block.classList.contains('paginated');

  function renderItems(list) {
    const ul = document.createElement('ul');
    list.forEach((item) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <a href="${item.link}"><strong>${item.title}</strong></a>
        <p>${item.description}</p>
        <span class="category">${item.category}</span>
      `;
      ul.appendChild(li);
    });
    return ul;
  }

  if (!isPaginated) {
    // ── Assignment 2 — show all items
    block.textContent = '';
    block.appendChild(renderItems(items));
    return;
  }

  // ── Assignment 3 — paginated (10 at a time)
  const PAGE_SIZE = 10;
  let currentPage = 0;
  const totalPages = Math.ceil(items.length / PAGE_SIZE);

  function renderPage(page) {
    block.textContent = '';

    const slice = items.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    block.appendChild(renderItems(slice));

    const nav = document.createElement('div');
    nav.classList.add('pagination');
    nav.innerHTML = `
      <button class="prev" ${page === 0 ? 'disabled' : ''}>Previous</button>
      <span>Page ${page + 1} of ${totalPages}</span>
      <button class="next" ${page === totalPages - 1 ? 'disabled' : ''}>Next</button>
    `;
    block.appendChild(nav);

    nav.querySelector('.prev').addEventListener('click', () => {
      if (currentPage > 0) {
        currentPage = Math.max(0, currentPage - 1);
        renderPage(currentPage);
      }
    });
    nav.querySelector('.next').addEventListener('click', () => {
      if (currentPage < totalPages - 1) {
        currentPage = Math.min(totalPages - 1, currentPage + 1);
        renderPage(currentPage);
      }
    });
  }

  renderPage(currentPage);
}
