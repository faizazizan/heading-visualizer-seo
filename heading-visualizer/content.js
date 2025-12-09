function createHeadingPanel() {
  // Avoid duplicate panel
  if (document.getElementById("heading-panel")) return;

  // Panel container
  const panel = document.createElement("div");
  panel.id = "heading-panel";
  panel.innerHTML = "<h4>Page Headings</h4><ul id='heading-list'></ul>";
  document.body.appendChild(panel);

  // Populate headings
  updateHeadingList();
}

function updateHeadingList() {
  const list = document.getElementById("heading-list");
  if (!list) return;
  list.innerHTML = "";

  document.querySelectorAll("h1, h2, h3").forEach(el => {
    const item = document.createElement("li");
    item.textContent = `${el.tagName}: ${el.textContent.trim().slice(0, 80)}`;
    item.classList.add(el.tagName.toLowerCase());

    // Scroll to heading when clicked
    item.addEventListener("click", () => {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.style.background = "#fffa8b";
      setTimeout(() => (el.style.background = ""), 1500);
    });

    list.appendChild(item);
  });
}

// Add highlights + panel on load
createHeadingPanel();
document.querySelectorAll("h1,h2,h3").forEach(el => {
  const tag = el.tagName;

  if (!el.querySelector(".heading-label")) {
    const label = document.createElement("span");
    label.textContent = ` <${tag}> `;
    label.classList.add("heading-label", tag.toLowerCase());
    el.prepend(label);
  }
});
