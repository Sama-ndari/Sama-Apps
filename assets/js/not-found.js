/* 404 page: a closed shop. */
function renderNotFound() {
  document.title = t("app_not_found") + " • Sama Apps";
  document.getElementById("notFound").innerHTML = closedShop({
    sign: "404", title: t("app_not_found"), text: t("app_not_found_desc"),
    href: "index.html", action: t("back_to_store"), note: t("shutter_closed")
  });
}
