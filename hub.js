const search = document.querySelector("#search");
const status = document.querySelector("#status");
const list = document.querySelector("#apps");

function makeCard(app) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  const name = document.createElement("h2");
  const description = document.createElement("p");
  const action = document.createElement("span");
  link.href = app.url;
  name.textContent = app.name;
  description.textContent = app.description;
  action.textContent = "Download app →";
  action.setAttribute("aria-hidden", "true");
  if (app.icon) {
    const icon = document.createElement("img");
    icon.className = "app-icon";
    icon.alt = "";
    icon.width = 48;
    icon.height = 48;
    icon.addEventListener("error", () => icon.remove(), { once: true });
    icon.src = app.icon;
    link.append(icon);
  }
  link.append(name, description, action);
  item.append(link);
  return item;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = appCatalog.filter(({ name, description }) =>
    `${name} ${description}`.toLowerCase().includes(query)
  );
  list.replaceChildren(...matches.map(makeCard));
  status.hidden = matches.length > 0;
  status.textContent = appCatalog.length ? "No apps match your search." : "No apps have been added yet.";
}

search.hidden = appCatalog.length === 0;
search.labels[0].hidden = search.hidden;
search.addEventListener("input", render);
render();
