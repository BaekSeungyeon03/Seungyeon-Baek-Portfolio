document.querySelectorAll(".submenu").forEach((submenu) => {
  const items = submenu.querySelectorAll(":scope > li");

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      if (item.querySelector(":scope > .year-list")) {
        item.classList.add("year-open");
      }
    });
  });

  const parentItem = submenu.closest(".nav-item");

  if (parentItem) {
    parentItem.addEventListener("mouseleave", () => {
      items.forEach((item) => {
        item.classList.remove("year-open");
      });
    });
  }
});