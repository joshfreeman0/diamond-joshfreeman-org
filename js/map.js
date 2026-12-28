(function () {
  "use strict";

  var places = window.DIAMOND_PLACES || [];
  var corners = window.DIAMOND_CORNERS || [];
  var diamond = window.DIAMOND_POLYGON || [];
  var mapEl = document.getElementById("diamond-map");
  if (!mapEl || typeof L === "undefined") {
    if (mapEl) mapEl.textContent = "The map could not be loaded.";
    return;
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var map = L.map("diamond-map", {
    zoomControl: false,
    attributionControl: false,
    worldCopyJump: false,
    tap: true
  }).setView([38.89315, -77.04073], 11);
  L.control.attribution({ prefix: false, position: "bottomright" }).addTo(map);

  var satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Imagery © Esri",
    maxZoom: 18
  });
  var streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap",
    maxZoom: 19
  });
  satellite.addTo(map);

  var diamondLayer = L.polygon(diamond, {
    color: "#f0d078",
    weight: 2.4,
    fillColor: "#d4aa37",
    fillOpacity: 0.16
  }).addTo(map);
  diamondLayer.bindTooltip("The Diamond", { permanent: false, direction: "center", className: "diamond-tip" });

  var outline = L.polygon(diamond, {
    color: "#f0d078",
    weight: 1,
    dashArray: "6 8",
    fill: false,
    opacity: 0.0
  }).addTo(map);

  var markers = {};
  var labels = {};
  var selected = null;
  var dashOffset = 0;
  var animating = !reduceMotion;

  function colorFor(place) {
    if (place.kind === "corner") return "#d4aa37";
    if (place.kind === "civic") return "#f4f1ea";
    return "#f0d078";
  }

  function shouldLabel(place) {
    var z = map.getZoom();
    var visible = map.getBounds().pad(-0.06).contains([place.lat, place.lon]);
    if (!visible) return false;
    if (place.id === "jones-point") return true;
    if (selected && selected.id === place.id) return true;
    if (place.id === "diamond") return false;
    if (place.kind === "corner") return z >= 10;
    if (place.id === "capitol") return z >= 12;
    return z >= 11;
  }

  function refreshLabels() {
    places.forEach(function (place) {
      var marker = markers[place.id];
      if (!marker) return;
      if (shouldLabel(place)) {
        if (!labels[place.id]) {
          marker.bindTooltip(place.short || place.name, {
            permanent: true,
            direction: place.id === "jones-point" || place.id === "capitol" ? "left" : "top",
            offset: [0, -8],
            className: "diamond-tip",
            opacity: 1
          });
          labels[place.id] = true;
        }
        marker.openTooltip();
      } else if (labels[place.id]) {
        marker.unbindTooltip();
        labels[place.id] = false;
      }
    });
  }

  function setPressed(id, on) {
    var btn = document.getElementById(id);
    if (btn) btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function setStyle(kind) {
    if (kind === "map") {
      if (map.hasLayer(satellite)) map.removeLayer(satellite);
      if (!map.hasLayer(streets)) streets.addTo(map);
    } else {
      if (map.hasLayer(streets)) map.removeLayer(streets);
      if (!map.hasLayer(satellite)) satellite.addTo(map);
    }
    setPressed("styleSat", kind !== "map");
    setPressed("styleMap", kind === "map");
  }

  function fly(lat, lon, zoom) {
    if (reduceMotion) map.setView([lat, lon], zoom);
    else map.flyTo([lat, lon], zoom, { duration: 0.7 });
  }

  function showDiamond() {
    map.fitBounds(diamondLayer.getBounds(), { padding: [32, 32], maxZoom: 12 });
  }

  function fillCard(place) {
    var card = document.getElementById("placeCard");
    card.classList.add("open");
    document.getElementById("placeName").textContent = place.name;
    document.getElementById("placeSub").textContent = place.subtitle || "";
    document.getElementById("placeSummary").textContent = place.summary || "";
    var source = document.getElementById("placeSource");
    source.href = place.source;
    source.textContent = place.sourceLabel || "Source";
    var actions = document.getElementById("placeActions");
    actions.innerHTML = "";
    (place.links || []).forEach(function (link) {
      var a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.label;
      actions.appendChild(a);
    });
  }

  function openPlace(place, move) {
    selected = place;
    fillCard(place);
    document.querySelectorAll(".place-chip").forEach(function (chip) {
      chip.classList.toggle("on", chip.getAttribute("data-id") === place.id);
    });
    Object.keys(markers).forEach(function (id) {
      var el = markers[id].getElement();
      if (el) el.classList.toggle("is-on", id === place.id);
    });
    if (move !== false) {
      if (place.fitDiamond) showDiamond();
      else fly(place.lat, place.lon, place.zoom || 12);
    }
    refreshLabels();
  }

  places.forEach(function (place) {
    if (place.id === "diamond") return;
    var marker = L.circleMarker([place.lat, place.lon], {
      radius: place.kind === "corner" ? 8 : 7,
      color: "#13294b",
      weight: 2,
      fillColor: colorFor(place),
      fillOpacity: 0.96
    }).addTo(map);
    marker.on("click", function () { openPlace(place); });
    markers[place.id] = marker;
  });

  diamondLayer.on("click", function () {
    var place = places.filter(function (p) { return p.id === "diamond"; })[0];
    if (place) openPlace(place);
  });

  document.getElementById("styleSat").addEventListener("click", function () { setStyle("sat"); });
  document.getElementById("styleMap").addEventListener("click", function () { setStyle("map"); });
  document.getElementById("zoomIn").addEventListener("click", function () { map.zoomIn(); });
  document.getElementById("zoomOut").addEventListener("click", function () { map.zoomOut(); });
  document.getElementById("viewDiamond").addEventListener("click", function () {
    var place = places.filter(function (p) { return p.id === "diamond"; })[0];
    if (place) openPlace(place);
    else showDiamond();
  });
  document.getElementById("viewJones").addEventListener("click", function () {
    var place = places.filter(function (p) { return p.id === "jones-point"; })[0];
    if (place) openPlace(place);
  });

  document.querySelectorAll(".place-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var id = chip.getAttribute("data-id");
      var place = places.filter(function (p) { return p.id === id; })[0];
      if (place) openPlace(place);
    });
  });

  map.on("zoomend", refreshLabels);
  map.on("moveend", refreshLabels);

  function tick() {
    if (!animating) return;
    dashOffset = (dashOffset + 0.35) % 28;
    outline.setStyle({ opacity: 0.85, dashOffset: String(-dashOffset) });
    requestAnimationFrame(tick);
  }

  map.fitBounds(diamondLayer.getBounds(), { padding: [32, 32], maxZoom: 12 });
  var start = places.filter(function (p) { return p.id === "diamond"; })[0];
  if (start) openPlace(start, false);
  setTimeout(function () {
    map.invalidateSize();
    map.fitBounds(diamondLayer.getBounds(), { padding: [32, 32], maxZoom: 12 });
    refreshLabels();
  }, 140);
  if (animating) requestAnimationFrame(tick);

  window.DiamondMap = { map: map, showDiamond: showDiamond, corners: corners };
})();
