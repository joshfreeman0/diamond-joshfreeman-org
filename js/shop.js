(function () {
  "use strict";

  var illustrations = {
    rings: '<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="96" r="36" fill="none" stroke="#d4aa37" stroke-width="8"/><polygon points="80,30 100,56 80,74 60,56" fill="#f0d078"/><polygon points="80,30 90,56 80,56" fill="#fff3c4"/></svg>',
    pendants: '<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M50 36c18 18 42 18 60 0" fill="none" stroke="#d4aa37" stroke-width="4"/><polygon points="80,62 104,92 80,128 56,92" fill="#f0d078"/><polygon points="80,62 92,92 80,92" fill="#fff3c4"/></svg>',
    earrings: '<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="52" cy="46" r="7" fill="#d4aa37"/><circle cx="108" cy="46" r="7" fill="#d4aa37"/><path d="M52 53v18M108 53v18" stroke="#d4aa37" stroke-width="3"/><polygon points="52,74 66,92 52,112 38,92" fill="#f0d078"/><polygon points="108,74 122,92 108,112 94,92" fill="#f0d078"/></svg>',
    bracelets: '<svg viewBox="0 0 160 160" aria-hidden="true"><ellipse cx="80" cy="86" rx="48" ry="28" fill="none" stroke="#d4aa37" stroke-width="8"/><polygon points="80,62 92,78 80,94 68,78" fill="#f0d078"/></svg>'
  };

  var state = { catalog: null, filter: "all" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function categoryCards(catalog) {
    return catalog.categories.map(function (cat) {
      return '<article class="shop-card" data-cat="' + esc(cat.id) + '">' +
        '<div class="art">' + (illustrations[cat.id] || illustrations.rings) + "</div>" +
        '<div class="body"><span class="badge-soon">Coming soon</span>' +
        "<h2>" + esc(cat.name) + "</h2>" +
        "<p>" + esc(cat.blurb) + "</p>" +
        "<p>No pieces, photographs, or prices are listed yet.</p></div></article>";
    }).join("");
  }

  function productCards(products) {
    return products.map(function (p) {
      var price = (p.price == null || p.price === "") ? "Price to be announced" : esc(String(p.price));
      var img = p.image
        ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name || "Jewelry piece") + '">'
        : (illustrations[p.category] || illustrations.rings);
      return '<article class="shop-card" data-cat="' + esc(p.category || "") + '">' +
        '<div class="art">' + img + "</div>" +
        '<div class="body"><span class="badge-soon">' + esc(p.status || "Coming soon") + "</span>" +
        "<h2>" + esc(p.name || "Untitled piece") + "</h2>" +
        "<p>" + esc(p.description || "") + "</p>" +
        "<p>" + price + "</p></div></article>";
    }).join("");
  }

  function applyFilter() {
    var shown = 0;
    document.querySelectorAll(".shop-card").forEach(function (card) {
      var ok = state.filter === "all" || card.getAttribute("data-cat") === state.filter;
      card.hidden = !ok;
      if (ok) shown += 1;
    });
    var empty = document.getElementById("empty");
    if (empty) empty.hidden = shown !== 0;
  }

  function render(catalog) {
    var grid = document.getElementById("grid");
    var products = Array.isArray(catalog.products) ? catalog.products.filter(function (p) {
      return p && p.name && p.published === true;
    }) : [];
    if (!products.length) {
      grid.innerHTML = categoryCards(catalog);
      document.getElementById("catalog-note").hidden = false;
    } else {
      grid.innerHTML = productCards(products);
      document.getElementById("catalog-note").hidden = true;
    }
    applyFilter();
  }

  document.querySelectorAll(".filters button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filters button").forEach(function (other) {
        var on = other === btn;
        other.classList.toggle("active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applyFilter();
    });
  });

  fetch("catalog.json", { credentials: "same-origin" })
    .then(function (res) {
      if (!res.ok) throw new Error("catalog");
      return res.json();
    })
    .then(function (catalog) {
      state.catalog = catalog;
      render(catalog);
    })
    .catch(function () {
      document.getElementById("grid").innerHTML = '<p class="empty-catalog">The shop catalog could not be loaded. Please refresh the page.</p>';
    });
})();
