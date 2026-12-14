export default async function decorate(block) {
  const resp = await fetch("/workshop-4/data.json");
  const json = await resp.json();
  const items = json.data;

  const ul = document.createElement("ul");
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <a href="${item.link}"><strong>${item.title}</strong></a>
      <p>${item.description}</p>
      <span class="category">${item.category}</span>
    `;
    ul.appendChild(li);
  });

  block.textContent = "";
  block.appendChild(ul);
}
