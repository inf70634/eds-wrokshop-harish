export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const columns = [...row.children];
  let imageColumn;
  let contentColumn;

  columns.forEach((column) => {
    if (column.querySelector('picture')) {
      imageColumn = column;
    } else {
      contentColumn = column;
    }
  });

  if (imageColumn) imageColumn.classList.add('hero-image-col');
  if (contentColumn) contentColumn.classList.add('hero-content-col');

  const isImageRight = [...block.classList].some((name) => (
    name === 'image-right'
    || name === 'right-image'
    || name === 'hero-image-right'
  ));
  if (isImageRight) block.classList.add('image-right');
  else block.classList.add('image-left');

  [...block.querySelectorAll('p')].forEach((paragraph) => {
    if (paragraph.textContent.trim().toLowerCase() === 'see more') {
      let link = paragraph.querySelector('a');
      if (!link) {
        link = document.createElement('a');
        const existingLink = block.querySelector('a[href]');
        if (existingLink) link.href = existingLink.href;
      }
      link.textContent = 'See more';
      link.classList.add('button', 'primary');
      paragraph.replaceChildren(link);
      paragraph.classList.add('button-wrapper');
    }
  });
}
