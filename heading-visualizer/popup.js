document.getElementById("toggle").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const panel = document.getElementById("heading-panel");
        if (panel) {
          panel.remove();
        } else {
          // re-run function if closed
          (function createHeadingPanel() {
            const panel = document.createElement("div");
            panel.id = "heading-panel";
            panel.innerHTML = "<h4>Page Headings</h4><ul id='heading-list'></ul>";
            document.body.appendChild(panel);
            document.querySelectorAll("h1, h2, h3").forEach(el => {
              const item = document.createElement("li");
              item.textContent = `${el.tagName}: ${el.textContent.trim().slice(0, 80)}`;
              item.classList.add(el.tagName.toLowerCase());
              item.addEventListener("click", () => el.scrollIntoView({ behavior: "smooth" }));
              document.getElementById("heading-list").appendChild(item);
            });
          })();
        }
      }
    });
  });
  