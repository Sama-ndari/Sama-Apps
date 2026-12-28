/* Building blocks of the street of shops, shared by every page.
   Colours come from [data-shop="<app id>"] in assets/css/shops.css. */

/** Painted sign with a shop name. */
function shopSign(name, modifier) {
  return '<span class="sign' + (modifier ? " sign--" + modifier : "") + '">' + name + "</span>";
}

/** Phone standing in the shop as its door. */
function shopDoor(src, alt) {
  return '<span class="door"><img src="' + src + '" alt="' + (alt || "") + '" width="1080" height="2400" /></span>';
}

/** Closed roller shutter with a small notice on it. */
function shopShutter(label) {
  return '<span class="shutter"><span class="shutter__note"><i class="bi bi-lock" aria-hidden="true"></i> ' + label + "</span></span>";
}

/** Awning, then whatever stands below it. */
function shopFront(inside) {
  return '<span class="front"><span class="awning" aria-hidden="true"></span><span class="front__doors">' + inside + "</span></span>";
}

/** Coloured band at the top of the guide and legal pages. */
function shopStrip(name, title, subtitle) {
  return (
    '<div class="strip"><div class="container strip__inner">' +
      shopSign(name, "small") +
      "<h1>" + title + "</h1>" +
      (subtitle ? "<p>" + subtitle + "</p>" : "") +
    '</div><span class="awning awning--wide" aria-hidden="true"></span></div>'
  );
}

/** Full-page closed shop, for an app or a page that does not exist. */
function closedShop(opts) {
  return (
    '<section class="closed"><div class="container closed__inner">' +
      '<div class="closed__text">' +
        shopSign(opts.sign, "tilted") +
        "<h1>" + opts.title + "</h1>" +
        "<p>" + opts.text + "</p>" +
        '<a class="btn" href="' + opts.href + '">' + opts.action + "</a>" +
      "</div>" +
      shopFront(shopShutter(opts.note)) +
    '</div></section><div class="pavement"></div>'
  );
}
