/* Seungyeon Baek — portfolio
   왼쪽 인덱스 메뉴를 여기서 한 번에 만들어 모든 페이지에 넣어요.
   메뉴를 바꾸고 싶을 때는 아래 MENU만 고치면 전체 페이지에 반영돼요. */

/* ───────── 메뉴 내용 (이 부분만 수정하세요) ─────────
   경로는 사이트 맨 위 폴더(index.html이 있는 곳) 기준이에요.
   - label : 화면에 보이는 이름
   - href  : 연결할 페이지
   - id    : 하위 메뉴가 있을 때 붙는 id (CSS에서 사용)
   - className : li에 붙일 클래스 (선택)
   - children  : 하위 메뉴 (선택)
   - years     : 연도 목록 [연도, 경로] (선택)                */
const MENU = [
  {
    label: "works",
    href: "pages/works/works.html",
    id: "works-submenu",
    children: [
      {
        label: "paintings",
        href: "pages/works/paintings/paintings.html",
        years: [
          ["2026", "pages/works/paintings/paintings-2026.html"],
          ["2025", "pages/works/paintings/paintings-2025.html"],
          ["2024", "pages/works/paintings/paintings-2024.html"],
        ],
      },
      { label: "books", href: "pages/works/books/books.html" },
    ],
  },
  {
    label: "texts",
    href: "pages/texts/texts.html",
    id: "texts-submenu",
    children: [
      { label: "statement", href: "pages/texts/statement/statement.html" },
      { label: "critics", href: "pages/texts/critics/critics.html" },
      { label: "notes", href: "pages/texts/notes/notes.html" },
    ],
  },
  { label: "drawings", href: "pages/drawings/drawings.html" },
  { label: "cv", href: "pages/cv/cv.html", className: "cv-item" },
  { label: "contact", href: "pages/contact/contact.html", className: "contact-item" },
];

/* ───────── 메뉴 만들기 ───────── */

// main.js 위치를 기준으로 사이트 맨 위 폴더를 찾아서, 어느 폴더의 페이지든 링크가 맞게 연결돼요.
const scriptEl =
  document.currentScript || document.querySelector('script[src$="js/main.js"]');
const SITE_ROOT = new URL("../", scriptEl.src);
const url = (path) => new URL(path, SITE_ROOT).href;

function renderYears(years) {
  const items = years
    .map(([year, path]) => `<li><a href="${url(path)}">${year}</a></li>`)
    .join("");
  return `<ul class="year-list">${items}</ul>`;
}

function renderChildren(item) {
  const children = item.children
    .map((child) => {
      const years = child.years ? renderYears(child.years) : "";
      return `<li><a href="${url(child.href)}">${child.label}</a>${years}</li>`;
    })
    .join("");
  return `<ul class="submenu" id="${item.id}">${children}</ul>`;
}

function renderItem(item) {
  if (item.children) {
    return `
      <li class="nav-item">
        <div class="nav-toggle">
          <a href="${url(item.href)}">${item.label}</a>
          <span class="toggle-mark"></span>
        </div>
        ${renderChildren(item)}
      </li>`;
  }
  const cls = item.className ? ` class="${item.className}"` : "";
  return `<li${cls}><a href="${url(item.href)}">${item.label}</a></li>`;
}

const nav = document.querySelector(".index-nav");
if (nav) {
  nav.setAttribute("aria-label", "Main navigation");
  nav.innerHTML = `<ul>${MENU.map(renderItem).join("")}</ul>`;
}

/* ───────── 하위 메뉴 호버 동작 ───────── */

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


/* ───────── paintings: 큰 작품 줄 비율 맞추기 ─────────
   한 줄에 사진이 여러 장일 때, 사진의 가로/세로 비율대로 폭을 나눠서
   높이가 같아지게 해요. 직접 정하고 싶으면 figure에 style="--ratio: 1.5"를 넣으세요. */
document.querySelectorAll(".feature-row img").forEach((img) => {
  const figure = img.closest("figure");

  const applyRatio = () => {
    if (!figure.style.getPropertyValue("--ratio") && img.naturalHeight) {
      figure.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight);
    }
  };

  if (img.complete) {
    applyRatio();
  } else {
    img.addEventListener("load", applyRatio);
  }
});
