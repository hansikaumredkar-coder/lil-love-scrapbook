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
