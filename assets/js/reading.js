/* Table of contents of the guide and legal pages: links on a computer, a list to pick from on a phone. */

function tocHtml(items, withSelect) {
  var select = withSelect
    ? '<select class="toc-select" id="tocSelect" aria-label="' + t("contents") + '">' + items.map(function (item) {
        return '<option value="' + item.id + '">' + item.title + "</option>";
      }).join("") + "</select>"
    : "";
  return select + '<nav class="toc" aria-label="' + (withSelect ? t("contents") : "Contents") + '">' + items.map(function (item) {
    return '<a href="#' + item.id + '">' + item.title + "</a>";
  }).join("") + "</nav>";
}

function markCurrentSection(id) {
  document.querySelectorAll(".toc a").forEach(function (link) {
    if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  var select = document.getElementById("tocSelect");
  if (select) select.value = id;
}

/** Highlights the section being read and wires the phone list. */
function initToc() {
  var sections = Array.prototype.slice.call(document.querySelectorAll(".prose > section[id]"));
  if (!sections.length) return;
  var backTop = document.getElementById("backTopBtn");

  function update() {
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 120) current = section;
    });
    markCurrentSection(current.id);
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 900);
  }

  var waiting = false;
  window.addEventListener("scroll", function () {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () { waiting = false; update(); });
  }, { passive: true });

  var select = document.getElementById("tocSelect");
  if (select) select.addEventListener("change", function () {
    document.getElementById(select.value).scrollIntoView();
  });
  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  update();
}
