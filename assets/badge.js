/*!
 * Aussie Verified badge
 * Paste where the badge should appear (copy it from your dashboard):
 *   <a class="aussieverified-badge" data-avid="XXXX-XXXX" data-site="…" href="…"><img src="…/image" …></a>
 *   <script src="https://aussieverified.com.au/badge.js" async></script>
 * Each website has its own code (data-site). The image shows anywhere, even where scripts
 * don't run. This script turns it into the full badge with its hover (or tap) card. On a
 * website the business hasn't verified, it says so instead. The older one-line form, a
 * script with data-avid, still works.
 * Some builders (Wix) put pasted code in a small frame of its own, which nothing can spill out of.
 * There the badge shrinks to fit, and where the card has no room a click opens the profile instead.
 */
(function () {
  "use strict";

  var GREEN = "#00843D";
  var GOLD = "#FFCD00";
  var EUC = "#0B5D3B";
  var INK = "#121417";
  var LABEL = "VERIFIED AUSTRALIAN BUSINESS";
  var AUS =
    "M74.2,7.8 L98.9,46.7 L90.9,78.8 L69.8,81.1 L58.6,72.4 L61.2,67.8 L60.8,65.0 L55.6,71.6 L44.4,62.0 L4.5,69.7 L2.1,35.3 L19.3,29.0 L31.8,13.4 L40.7,16.6 L46.4,5.6 L57.8,7.8 L55.1,16.0 L67.6,23.5 L74.2,7.8 Z";
  var TICK = "23.8,48.1 37.1,35.6 49.5,48.9 75.3,16.9 90.9,16.9 49.5,73.1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Our logo: green tile, white Australia, Tasmania triangle, gold tick.
  function logo(size, ring) {
    var sw = size >= 64 ? 7 : size >= 32 ? 9 : 12;
    var r = 5 + sw * 0.3;
    var f = function (n) { return n.toFixed(1); };
    var tas = f(82.6 - r) + "," + f(91.2 - r * 0.55) + " " + f(82.6 + r) + "," + f(91.2 - r * 0.55) + " " + f(82.6) + "," + f(91.2 + r * 0.9);
    return (
      '<svg class="logo" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true" style="border-radius:' +
      size * 0.23 + "px" + (ring ? ";box-shadow:0 0 0 1px #fff" : "") + '">' +
      '<rect width="100" height="100" rx="23" fill="' + GREEN + '"/>' +
      '<g transform="translate(12 17) scale(0.7)"><path d="' + AUS + '" fill="none" stroke="#fff" stroke-width="' + sw +
      '" stroke-linejoin="round" stroke-miterlimit="3"/><polygon points="' + tas + '" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>' +
      '<g transform="translate(14 20) scale(0.72)"><polygon points="' + TICK + '" fill="' + GREEN + '" stroke="' + GREEN +
      '" stroke-width="9"/><polygon points="' + TICK + '" fill="' + GOLD + '"/></g></svg>'
    );
  }

  // Text colours for a Pro owner's custom colour (same rules as the site).
  function lum(hex) {
    var h = hex.replace("#", "");
    var c = [0, 2, 4].map(function (i) {
      var v = parseInt(h.substr(i, 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function textOn(bg) {
    var l = lum(bg);
    return (l + 0.05) / (lum(INK) + 0.05) >= 1.05 / (l + 0.05) ? INK : "#FFFFFF";
  }
  function mutedOn(bg) { return textOn(bg) === INK ? "rgba(18,20,23,0.68)" : "rgba(255,255,255,0.78)"; }
  function lineOn(bg) { return textOn(bg) === INK ? "rgba(18,20,23,0.12)" : "rgba(255,255,255,0.16)"; }
  function ringOn(bg) {
    var h = bg.replace("#", "");
    var d = Math.hypot(parseInt(h.substr(0, 2), 16) - 0, parseInt(h.substr(2, 2), 16) - 0x84, parseInt(h.substr(4, 2), 16) - 0x3d);
    return textOn(bg) === "#FFFFFF" || d < 90;
  }

  var CSS =
    ":host{all:initial;display:inline-block;position:relative;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;line-height:1.2;color:" + INK + "}" +
    "*{box-sizing:border-box}" +
    ".wrap{display:inline-flex;flex-direction:column;align-items:center;gap:8px;position:relative}" +
    ".badge{display:inline-flex;align-items:center;gap:12px;padding:8px 18px 8px 8px;border-radius:12px;border:1px solid #C9CFCC;background:#fff;color:" + INK + ";text-decoration:none;box-shadow:0 6px 18px -10px rgba(18,20,23,.4);cursor:pointer}" +
    ".badge:focus-visible{outline:2px solid " + EUC + ";outline-offset:3px}" +
    ".txt{display:flex;flex-direction:column;gap:2px}" +
    ".label{font-weight:800;font-size:12px;letter-spacing:.09em}" +
    ".ident{font-weight:600;font-size:12.5px}" +
    ".logo{flex:none;display:block}" +
    ".float .promo{background:#fff;padding:3px 10px;border-radius:99px;box-shadow:0 2px 8px -3px rgba(18,20,23,.3)}" +
    ".promo{font-size:11.5px;color:#5F646C}.promo a{color:" + EUC + ";font-weight:600;text-decoration:none}.promo a:hover{text-decoration:underline}" +
    ".card{position:absolute;left:0;bottom:calc(100% + 12px);width:340px;max-width:calc(100vw - 24px);z-index:2147483000;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity .15s,transform .15s,visibility .15s}" +
    ".card.below{bottom:auto;top:calc(100% + 12px)}" +
    ".card.open{opacity:1;visibility:visible;transform:none}" +
    ".panel{border-radius:12px;border:1px solid #E2E5E3;overflow:hidden;font-size:13.5px;line-height:1.4;box-shadow:0 18px 40px -16px rgba(18,20,23,.38)}" +
    ".head{display:flex;align-items:center;gap:14px;padding:18px 20px}" +
    ".hl{font-weight:800;font-size:10.5px;letter-spacing:.1em}" +
    ".name{font-weight:800;font-size:19px;letter-spacing:-.015em;line-height:1.15}" +
    ".hid{font-size:13px}" +
    "ul{list-style:none;margin:0;padding:16px 20px;display:flex;flex-direction:column;gap:9px}" +
    "li{display:flex;justify-content:space-between;gap:16px}li b{font-weight:600;text-align:right}" +
    ".foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 20px;white-space:nowrap}" +
    ".foot a{font-weight:600;text-decoration:none}.foot a:hover{text-decoration:underline}" +
    ".date{display:inline-flex;align-items:center;gap:6px;font-size:12px}" +
    ".dot{width:7px;height:7px;border-radius:50%;animation:p 1.8s ease-in-out infinite}" +
    "@keyframes p{50%{opacity:.35}}@media (prefers-reduced-motion:reduce){.dot{animation:none}.card{transition:none}}" +
    ".caret{position:absolute;left:28px;bottom:-7px;width:14px;height:14px;transform:rotate(45deg);border-right:1px solid;border-bottom:1px solid}" +
    ".below .caret{bottom:auto;top:-7px;border:0;border-left:1px solid;border-top:1px solid}" +
    ".badge.warn{border-color:" + GOLD + ";box-shadow:none}" +
    ".framed .label,.framed .promo{white-space:nowrap}" +
    // In the browser's top layer no section of the owner's theme can cut the card off.
    ".card[popover]{position:fixed;right:auto;bottom:auto;margin:0;padding:0;border:0;background:transparent;overflow:visible;color:" + INK + "}" +
    ".msg{margin:0;padding:16px 20px;font-size:13.5px;line-height:1.45}.msg b{font-weight:600}.msg+.msg{padding-top:0}.msg a{color:inherit;font-weight:600}";

  var WARN = "#8A4B00";

  // Shown instead of our logo when the badge is on a website it isn't verified for.
  function warnIcon(size) {
    // Drawn 10% larger so the "!" can sit past the logo's corner; the negative margins keep the layout.
    var big = size * 1.1, out = size * 0.1;
    return (
      '<svg class="logo" width="' + big + '" height="' + big + '" viewBox="0 0 110 110" aria-hidden="true" style="margin:0 -' + out + "px -" + out + 'px 0">' +
      '<rect width="100" height="100" rx="23" fill="#C9CFCC"/>' +
      '<g transform="translate(12 17) scale(0.7)"><path d="' + AUS + '" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-miterlimit="3"/>' +
      '<polygon points="74.9,87.0 90.3,87.0 82.6,98.1" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>' +
      '<g transform="translate(14 20) scale(0.72)"><polygon points="' + TICK + '" fill="#C9CFCC" stroke="#C9CFCC" stroke-width="9"/><polygon points="' + TICK + '" fill="#F3F5F4"/></g>' +
      '<g transform="translate(62 62) scale(2.4)"><circle cx="10" cy="10" r="9" fill="' + WARN + '" stroke="#fff" stroke-width="2"/>' +
      '<path d="M10 5.5v5.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="10" cy="14" r="1.3" fill="#fff"/></g></svg>'
    );
  }

  // A badge on a website the business hasn't verified: say so, without naming the business.
  // It may be the owner's own website that isn't verified yet, not a copy.
  function mismatchHtml(d) {
    var label = "NOT VERIFIED FOR THIS WEBSITE";
    var home = esc(d.home || "https://aussieverified.com.au");
    var site = String(d.site || "").toLowerCase().replace(/^www\./, "");
    return (
      "<style>" + CSS + "</style>" +
      '<span class="wrap">' +
      '<a class="badge warn" href="' + home + '" target="_blank" rel="noopener" aria-haspopup="dialog" aria-expanded="false">' +
      warnIcon(40) +
      '<span class="txt"><span class="label" style="color:' + WARN + '">' + label + '</span><span class="ident" style="color:#5F646C">Checked by aussieverified.com.au</span></span></a>' +
      '<div class="card" role="dialog" aria-label="' + label.toLowerCase() + '">' +
      '<div class="panel" style="background:#fff;color:' + INK + ';border-color:#E2E5E3">' +
      '<div class="head" style="background:#FFF1DC;color:' + INK + '">' + warnIcon(48) +
      '<div style="display:flex;flex-direction:column;gap:3px;min-width:0"><span class="hl" style="color:' + WARN + '">' + label +
      '</span><span class="name" style="overflow-wrap:anywhere">' + esc(site) + "</span></div></div>" +
      '<p class="msg" style="border-top:1px solid #E2E5E3">This website hasn\'t been verified with Aussie Verified, so this badge doesn\'t vouch for it.</p>' +
      '<p class="msg">To show the Aussie Verified badge here, register at aussieverified.com.au and get a badge for <b>' + esc(site) + "</b>.</p>" +
      '<p class="msg" style="color:#5F646C">Having trouble? Email <a href="mailto:hello@aussieverified.com.au">hello@aussieverified.com.au</a></p>' +
      '<div class="foot" style="border-top:1px solid #E2E5E3"><a href="' + home + '" target="_blank" rel="noopener" style="color:' + INK + '">Register and get your badge →</a></div>' +
      "</div>" +
      '<span class="caret" style="background:#fff;border-color:#E2E5E3"></span>' +
      "</div></span>"
    );
  }

  // True inside another page's frame.
  var framed = (function () {
    try { return window.self !== window.top; } catch { return true; }
  })();

  function draw(root, d) {
    var custom = d.colours && d.colours.primary && d.colours.secondary;
    var head = custom ? d.colours.primary : "#FFFFFF";
    var body = custom ? d.colours.secondary : "#FFFFFF";
    var bodyText = textOn(body);
    var line = custom ? lineOn(body) : "#E2E5E3";
    var border = custom ? (bodyText === "#FFFFFF" ? "#3D4148" : lineOn(body)) : "#E2E5E3";
    var labelColour = custom ? textOn(head) : EUC;
    var muted = custom ? mutedOn(head) : "#5F646C";

    var badgeStyle = custom ? ' style="background:' + head + ";border-color:" + head + ";color:" + textOn(head) + '"' : "";
    var rows = (d.rows || [])
      .map(function (r) { return "<li><span style=\"color:" + (custom ? mutedOn(body) : "#5F646C") + '">' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></li>"; })
      .join("");

    root.innerHTML = d.mismatch ? mismatchHtml(d) :
      "<style>" + CSS + "</style>" +
      '<span class="wrap">' +
      '<a class="badge" href="' + esc(d.profileUrl) + '" target="_blank" rel="noopener" aria-haspopup="dialog" aria-expanded="false"' + badgeStyle + ">" +
      logo(40, custom && ringOn(head)) +
      '<span class="txt"><span class="label" style="color:' + labelColour + '">' + LABEL + '</span><span class="ident" style="color:' + muted + '">' + esc(d.ident) + "</span></span></a>" +
      (d.plan === "free" ? '<span class="promo">Verified at <a href="https://aussieverified.com.au" target="_blank" rel="noopener">aussieverified.com.au</a></span>' : "") +
      '<div class="card" role="dialog" aria-label="' + esc(d.name) + ', verified Australian business">' +
      '<div class="panel" style="background:' + body + ";color:" + bodyText + ";border-color:" + border + '">' +
      '<div class="head" style="background:' + head + ";color:" + textOn(head) + '">' + logo(48, custom && ringOn(head)) +
      '<div style="display:flex;flex-direction:column;gap:3px;min-width:0"><span class="hl" style="color:' + (custom ? mutedOn(head) : EUC) + '">' + LABEL +
      '</span><span class="name">' + esc(d.name) + '</span><span class="hid" style="color:' + muted + '">' + esc(d.ident) + "</span></div></div>" +
      '<ul style="border-top:1px solid ' + line + '">' + rows + "</ul>" +
      '<div class="foot" style="border-top:1px solid ' + line + '"><a href="' + esc(d.profileUrl) + '" target="_blank" rel="noopener" style="color:' + bodyText + '">View verified profile →</a>' +
      '<span class="date" style="color:' + (custom ? mutedOn(body) : "#5F646C") + '"><span class="dot" style="background:' + (bodyText === "#FFFFFF" ? "#3DDC97" : "#146B47") + '"></span>' + esc(d.checked) + "</span></div>" +
      "</div>" +
      '<span class="caret" style="background:' + body + ";border-color:" + border + '"></span>' +
      "</div></span>";

    var wrap = root.querySelector(".wrap");
    var badge = root.querySelector(".badge");
    var card = root.querySelector(".card");
    var timer;
    var roomForCard = true;

    // The card goes in the top layer where the browser can (all current ones).
    var layered = typeof card.showPopover === "function";
    if (layered) card.setAttribute("popover", "manual");
    var hiding;

    // In a frame nothing can spill outside it: shrink the badge to fit, and offer the card only
    // if the whole of it fits in the frame. Otherwise a click goes to the profile.
    function fit() {
      close(0);
      wrap.style.zoom = "";
      var page = document.documentElement;
      var at = wrap.getBoundingClientRect();
      var left = Math.max(0, at.left);
      var top = Math.max(0, at.top);
      var across = page.clientWidth - left - Math.min(left, 12);
      var down = window.innerHeight - top - Math.min(top, 8);
      var scale = Math.min(1, across / wrap.offsetWidth, down / wrap.offsetHeight);
      if (scale > 0 && scale < 1) wrap.style.zoom = String(scale);
      roomForCard = false;
      if (layered && scale === 1 && page.clientWidth >= 300) {
        card.showPopover();
        var h = card.offsetHeight;
        card.hidePopover();
        var b = wrap.getBoundingClientRect();
        roomForCard = b.top >= h + 12 || window.innerHeight - b.bottom >= h + 12;
      }
      if (roomForCard) badge.setAttribute("aria-haspopup", "dialog");
      else badge.removeAttribute("aria-haspopup");
    }

    function place() {
      card.classList.remove("below");
      var b = badge.getBoundingClientRect();
      var all = wrap.getBoundingClientRect();
      var h = card.offsetHeight || 340;
      var w = card.offsetWidth;
      // Above the badge, unless there isn't room there and there's more below.
      var under = window.innerHeight - all.bottom;
      var below = b.top < h + 12 && (under >= h + 12 || (!layered && under > b.top));
      if (below) card.classList.add("below");
      var view = document.documentElement.clientWidth;
      var x = Math.max(12, Math.min(b.left, view - 12 - w));
      if (layered) {
        card.style.left = x + "px";
        card.style.top = (below ? all.bottom + 12 : b.top - h - 12) + "px";
      } else {
        card.style.left = x - b.left + "px";
      }
      root.querySelector(".caret").style.left = Math.max(14, Math.min(w - 28, 28 + b.left - x)) + "px";
    }
    function open() {
      clearTimeout(timer);
      if (!roomForCard || card.classList.contains("open")) return;
      clearTimeout(hiding);
      if (layered && !card.matches(":popover-open")) card.showPopover();
      place();
      // Whole or not at all: with no room on either side there's no card, and a tap follows the link.
      var h = card.offsetHeight;
      var b = badge.getBoundingClientRect();
      if (layered && b.top < h + 12 && window.innerHeight - wrap.getBoundingClientRect().bottom < h + 12) {
        card.hidePopover();
        return;
      }
      card.classList.add("open");
      badge.setAttribute("aria-expanded", "true");
    }
    function close(delay) {
      clearTimeout(timer);
      timer = setTimeout(function () {
        card.classList.remove("open");
        badge.setAttribute("aria-expanded", "false");
        // Leave the top layer once the fade is done.
        if (layered) hiding = setTimeout(function () { if (card.matches(":popover-open")) card.hidePopover(); }, 160);
      }, delay || 0);
    }

    var hover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
    if (hover) {
      wrap.addEventListener("mouseenter", open);
      wrap.addEventListener("mouseleave", function () { close(180); });
    }
    // Keyboard focus opens the card. On touch screens a tap focuses the link too (Android),
    // which used to open the card before the tap landed, so the tap went to the profile.
    function keyboardFocus(el) {
      try { return el.matches(":focus-visible"); } catch { return true; }
    }
    wrap.addEventListener("focusin", function (e) { if (hover || keyboardFocus(e.target)) open(); });
    wrap.addEventListener("focusout", function (e) { if (!wrap.contains(e.relatedTarget)) close(0); });
    // Touch: tapping the badge opens or closes the card; "View … profile" in the card opens the profile.
    badge.addEventListener("click", function (e) {
      // With no room for the card, the tap follows the link to the profile.
      if (hover || !roomForCard) return;
      if (card.classList.contains("open")) close(0);
      else open();
      // No card (no room just now): let the tap go to the profile.
      if (card.classList.contains("open") || card.matches(":popover-open")) e.preventDefault();
    });
    document.addEventListener("click", function (e) {
      if (card.classList.contains("open") && e.composedPath().indexOf(wrap) === -1) close(0);
    });
    // A card in the top layer doesn't scroll with the page, so move it along.
    function follow() { if (layered && card.classList.contains("open")) place(); }
    window.addEventListener("scroll", follow, { capture: true, passive: true });
    window.addEventListener("resize", follow);
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        close(0);
        badge.focus();
      }
    });
    return framed ? fit : null;
  }

  function originOf(src) {
    try { return new URL(src).origin; } catch { return "https://aussieverified.com.au"; }
  }

  // Draws the badge into a new element placed just before (or after) `anchor`.
  // On success `fallback` (the image badge, if any) is removed; on failure it stays.
  // `cached` is badge data the site already has (the WordPress plugin fetches it on its server),
  // so the badge shows even when the visitor can't reach us.
  function render(anchor, avid, origin, fallback, after, cached) {
    var host = document.createElement("span");
    host.className = "aussieverified-badge-live";
    host.style.display = "none";
    anchor.parentNode.insertBefore(host, after ? anchor.nextSibling : anchor);
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

    function show(d) {
      if (!d) { host.remove(); return; }
      var fit = draw(root, d);
      // Floating in a corner (the plugin's corner placement): the line under the badge needs its own background.
      if (anchor.getAttribute && anchor.getAttribute("data-av-float")) {
        var w = root.querySelector(".wrap");
        if (w) w.classList.add("float");
      }
      host.style.display = "inline-block";
      if (fallback) fallback.remove();
      if (fit) {
        var w2 = root.querySelector(".wrap");
        w2.classList.add("framed");
        fit();
        window.addEventListener("resize", fit);
      }
    }
    if (cached) { show(cached); return; }
    fetch(origin + "/api/badge/" + encodeURIComponent(avid) + "?site=" + encodeURIComponent(location.hostname), { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(show)
      .catch(function () { host.remove(); });
  }

  // Badge data the page carries (data-av-data, with data-av-at in seconds). Too old to vouch after 3 days.
  var MAX_AGE = 3 * 24 * 3600;
  function cachedData(el) {
    var raw = el.getAttribute("data-av-data");
    var at = Number(el.getAttribute("data-av-at"));
    if (!raw || !at || Date.now() / 1000 - at > MAX_AGE) return null;
    try { var d = JSON.parse(raw); return d && typeof d === "object" ? d : null; } catch { return null; }
  }

  var scriptOrigin = document.currentScript ? originOf(document.currentScript.src) : null;

  // Older form: <script src=".../badge.js" data-avid="…">.
  function mountScript(script) {
    if (script.getAttribute("data-av-mounted")) return;
    script.setAttribute("data-av-mounted", "1");
    var avid = script.getAttribute("data-avid");
    if (avid) render(script, avid, originOf(script.src), null, true);
  }

  // The plugin's image badge: if the image can't load, say we couldn't check. Plain text only.
  // (Pasted codes carry their own handler instead.)
  function watchImage(el) {
    var text = el.getAttribute("data-av-fallback");
    var img = text && el.querySelector("img");
    if (!img) return;
    function fail() {
      var line = document.createElement("span");
      line.textContent = text;
      line.style.cssText = "display:inline-block;white-space:nowrap;padding:8px 12px;border:1px solid #C9CFCC;border-radius:8px;font:600 13px/1.3 system-ui,sans-serif;color:#5F646C";
      if (img.parentNode) img.parentNode.replaceChild(line, img);
    }
    // This script loads late, so the image may already have failed.
    if (img.complete && !img.naturalWidth) fail();
    else img.addEventListener("error", fail, { once: true });
  }

  // Current form: the image badge <a class="aussieverified-badge" data-avid="…">.
  function mountImage(el) {
    if (el.getAttribute("data-av-mounted")) return;
    el.setAttribute("data-av-mounted", "1");
    watchImage(el);
    var avid = el.getAttribute("data-avid");
    if (!avid) return;
    // The plugin serves this script from the owner's site, so it names our address on the badge.
    var origin = el.getAttribute("data-av-origin") || scriptOrigin || originOf(el.getAttribute("href") || "");
    render(el, avid, origin, el, false, cachedData(el));
  }

  function mountAll() {
    var scripts = document.querySelectorAll('script[data-avid][src*="badge.js"]');
    for (var i = 0; i < scripts.length; i++) mountScript(scripts[i]);
    var images = document.querySelectorAll(".aussieverified-badge[data-avid]");
    for (var j = 0; j < images.length; j++) mountImage(images[j]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
})();
