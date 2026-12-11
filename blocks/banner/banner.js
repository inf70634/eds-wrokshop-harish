export default function decorate(block) {
  const rows = [...block.children];

  const getValue = (index) => rows[index]?.children[1];

  const image = getValue(0)?.querySelector('picture');
  const title = getValue(1)?.textContent.trim();
  const description = getValue(2)?.textContent.trim();
  const link = getValue(3)?.querySelector('a');

  const content = document.createElement('div');
  content.className = 'banner-content';

  if (image) content.append(image);

  if (title) {
    const heading = document.createElement('h2');
    heading.textContent = title;
    content.append(heading);
  }

  if (description) {
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    content.append(paragraph);
  }

  if (link) {
    link.classList.add('banner-cta');
    content.append(link);
  }

  block.replaceChildren(content);
}
