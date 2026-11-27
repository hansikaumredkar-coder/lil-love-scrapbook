const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const pageId = tab.dataset.page;

    tabs.forEach((item) => {
      item.classList.toggle("active", item === tab);
    });

    pages.forEach((page) => {
      const isSelected = page.id === pageId;
      page.hidden = !isSelected;
      page.classList.toggle("active", isSelected);
    });
  });
});
const memoryButton = document.getElementById("memory-button");
const memoryNote = document.getElementById("memory-note");
const memoryMessage = document.getElementById("memory-message");

const tinyMemories = [
  "A little hello that turned into a whole conversation. 💌",
  "That time we laughed so much over something silly. 🧸",
  "A simple check-in that made the day feel brighter. 🌷",
  "One of those moments when talking felt easy and cozy. ☁️",
  "A memory still waiting to be made—our next little adventure! ✨"
];

let memoryIndex = 0;

memoryButton.addEventListener("click", () => {
  memoryMessage.textContent = tinyMemories[memoryIndex];
  memoryNote.hidden = false;

  memoryIndex = (memoryIndex + 1) % tinyMemories.length;
});
const secretButton = document.getElementById("secret-button");
const secretMessage = document.getElementById("secret-message");

secretButton.addEventListener("click", () => {
  secretMessage.hidden = !secretMessage.hidden;
  secretButton.textContent = secretMessage.hidden
    ? "Open your letter 💌"
    : "Close your letter ✨";
});
