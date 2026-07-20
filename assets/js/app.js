/* Ball Knowledge — interactions
   - theme toggle (persisted)
   - product card rendering from window.PRODUCTS
   - per-card image carousel (arrows / dots / counter / swipe / keyboard)
   - scroll reveal
*/
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Theme toggle ---------- */
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("bk-theme", next); } catch (e) {}
      toggle.setAttribute("aria-pressed", String(next === "dark"));
    });
  }

  /* ---------- Small SVG helpers ---------- */
  var ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
  var ARROW_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
  var CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>';

  /* ---------- Render products ---------- */
  var grid = document.getElementById("productGrid");
  var products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

  function buildCard(p) {
    var multi = p.images.length > 1;

    var card = document.createElement("article");
    card.className = "p-card" + (multi ? "" : " p-single");

    /* Gallery */
    var gallery = document.createElement("div");
    gallery.className = "p-gallery";
    if (multi) { gallery.tabIndex = 0; gallery.setAttribute("role", "group"); gallery.setAttribute("aria-label", p.name + " photos"); }

    // Anchor wrapping the image stack (click-through to Amazon)
    var link = document.createElement("a");
    link.className = "p-imglink";
    link.href = p.url;
    link.target = "_blank";
    link.rel = "nofollow sponsored noopener";
    link.setAttribute("aria-label", "Shop " + p.name + " on Amazon");

    p.images.forEach(function (src, i) {
      var slide = document.createElement("div");
      slide.className = "p-slide" + (i === 0 ? " is-active" : "");
      var img = document.createElement("img");
      img.src = src;
      img.alt = p.name + " — photo " + (i + 1);
      img.loading = i === 0 ? "eager" : "lazy";
      img.decoding = "async";
      slide.appendChild(img);
      link.appendChild(slide);
    });
    gallery.appendChild(link);

    // Category chip
    var cat = document.createElement("span");
    cat.className = "p-cat";
    cat.textContent = p.category;
    gallery.appendChild(cat);

    if (multi) {
      // Arrows (siblings of the anchor, higher z-index)
      var prev = document.createElement("button");
      prev.type = "button"; prev.className = "p-arrow p-arrow--prev";
      prev.setAttribute("aria-label", "Previous photo"); prev.innerHTML = ARROW_L;
      var next = document.createElement("button");
      next.type = "button"; next.className = "p-arrow p-arrow--next";
      next.setAttribute("aria-label", "Next photo"); next.innerHTML = ARROW_R;

      // Counter
      var counter = document.createElement("div");
      counter.className = "p-counter";
      counter.textContent = "1 / " + p.images.length;

      // Dots
      var dots = document.createElement("div");
      dots.className = "p-dots";
      var dotEls = p.images.map(function (_, i) {
        var d = document.createElement("button");
        d.type = "button"; d.className = "p-dot" + (i === 0 ? " is-active" : "");
        d.setAttribute("aria-label", "Go to photo " + (i + 1));
        if (i === 0) d.setAttribute("aria-current", "true");
        dots.appendChild(d);
        return d;
      });

      gallery.appendChild(prev);
      gallery.appendChild(next);
      gallery.appendChild(counter);
      gallery.appendChild(dots);

      // State + behaviour
      var slides = link.querySelectorAll(".p-slide");
      var index = 0;
      var len = p.images.length;

      function show(n) {
        index = (n + len) % len;
        for (var i = 0; i < slides.length; i++) slides[i].classList.toggle("is-active", i === index);
        for (var j = 0; j < dotEls.length; j++) {
          var on = j === index;
          dotEls[j].classList.toggle("is-active", on);
          if (on) dotEls[j].setAttribute("aria-current", "true"); else dotEls[j].removeAttribute("aria-current");
        }
        counter.textContent = (index + 1) + " / " + len;
      }
      function step(dir, ev) { if (ev) { ev.preventDefault(); ev.stopPropagation(); } show(index + dir); }

      prev.addEventListener("click", function (e) { step(-1, e); });
      next.addEventListener("click", function (e) { step(1, e); });
      dotEls.forEach(function (d, i) { d.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); show(i); }); });

      // Keyboard on the gallery
      gallery.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") step(-1, e);
        else if (e.key === "ArrowRight") step(1, e);
      });

      // Touch swipe
      var startX = 0, startY = 0, tracking = false;
      gallery.addEventListener("touchstart", function (e) {
        var t = e.changedTouches[0]; startX = t.clientX; startY = t.clientY; tracking = true;
      }, { passive: true });
      gallery.addEventListener("touchend", function (e) {
        if (!tracking) return; tracking = false;
        var t = e.changedTouches[0];
        var dx = t.clientX - startX, dy = t.clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }

    card.appendChild(gallery);

    /* Body */
    var body = document.createElement("div");
    body.className = "p-body";

    var name = document.createElement("h3");
    name.className = "p-name";
    name.textContent = p.name;
    body.appendChild(name);

    if (p.tagline) {
      var tag = document.createElement("p");
      tag.className = "p-tag";
      tag.textContent = p.tagline;
      body.appendChild(tag);
    }

    if (p.price) {
      var priceRow = document.createElement("div");
      priceRow.className = "p-pricerow";
      var price = document.createElement("span");
      price.className = "p-price";
      price.textContent = p.price;
      var priceNote = document.createElement("span");
      priceNote.className = "p-price-note";
      priceNote.textContent = "at time of writing";
      priceRow.appendChild(price);
      priceRow.appendChild(priceNote);
      body.appendChild(priceRow);
    }

    var buy = document.createElement("a");
    buy.className = "p-buy";
    buy.href = p.url;
    buy.target = "_blank";
    buy.rel = "nofollow sponsored noopener";
    buy.innerHTML = CART + "<span>Shop Now</span>";
    buy.setAttribute("aria-label", "Shop " + p.name + " on Amazon");
    body.appendChild(buy);

    card.appendChild(body);
    return card;
  }

  if (grid && products.length) {
    var frag = document.createDocumentFragment();
    products.forEach(function (p) { frag.appendChild(buildCard(p)); });
    grid.appendChild(frag);
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
