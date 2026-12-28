window.DIAMOND_CORNERS = [
  { id: "south", name: "South corner", short: "South", lat: 38.79033915, lon: -77.04058603, note: "Jones Point, Alexandria, Virginia. South corner of the original federal district." },
  { id: "west", name: "West corner", short: "West", lat: 38.89324513, lon: -77.17230114, note: "West corner of the original ten-mile-square federal district." },
  { id: "north", name: "North corner", short: "North", lat: 38.99595651, lon: -77.04098558, note: "North corner of the original ten-mile-square federal district." },
  { id: "east", name: "East corner", short: "East", lat: 38.8928605, lon: -76.90916553, note: "East corner of the original ten-mile-square federal district." }
];

window.DIAMOND_POLYGON = window.DIAMOND_CORNERS.map(function (c) {
  return [c.lat, c.lon];
});

window.DIAMOND_PLACES = [
  {
    id: "jones-point",
    name: "Jones Point",
    subtitle: "South corner of the Diamond, 1791",
    lat: 38.79033915,
    lon: -77.04058603,
    zoom: 15,
    kind: "corner",
    summary: "Jones Point is the south corner of the original ten-mile federal district. The south cornerstone was set here on April 15, 1791. The weathered stone at the site today is the 1794 replacement.",
    source: "https://www.nps.gov/places/information-panel-dc-s-first-building-block.htm",
    sourceLabel: "National Park Service",
    links: [
      { href: "https://joshfreeman.org/us/south-cornerstone/", label: "South cornerstone history" },
      { href: "https://joshfreeman.org/us/dc-vr/?spot=jones-point", label: "Jones Point in the D.C. model" }
    ]
  },
  {
    id: "diamond",
    name: "The Diamond",
    subtitle: "Original 10-by-10-mile federal district",
    lat: 38.89315,
    lon: -77.04073,
    zoom: 11,
    kind: "district",
    fitDiamond: true,
    summary: "The Residence Act of July 16, 1790 authorized a federal district not exceeding ten miles square on the Potomac. The surveyed district is a diamond of about 100 square miles, with its south corner at Jones Point.",
    source: "https://history.house.gov/Historical-Highlights/1700s/The-Permanent-Seat-of-Government-Act/",
    sourceLabel: "U.S. House of Representatives",
    links: [
      { href: "https://joshfreeman.org/us/dc-vr/", label: "Washington, D.C. model" },
      { href: "#founding", label: "Founding of the district" }
    ]
  },
  {
    id: "capitol",
    name: "United States Capitol",
    short: "Capitol",
    subtitle: "Seat of Congress in Washington, D.C.",
    lat: 38.8899,
    lon: -77.0091,
    zoom: 14,
    kind: "civic",
    summary: "The federal government moved from Philadelphia to the District of Columbia in 1800. The Capitol is the meeting place of Congress inside the original district.",
    source: "https://www.archives.gov/research/district-of-columbia",
    sourceLabel: "National Archives",
    links: [
      { href: "https://joshfreeman.org/us/dc-vr/", label: "Washington, D.C. model" }
    ]
  },
  {
    id: "west",
    name: "West corner",
    subtitle: "Original federal district",
    lat: 38.89324513,
    lon: -77.17230114,
    zoom: 14,
    kind: "corner",
    summary: "The west corner of the original ten-mile-square federal district surveyed in 1791.",
    source: "https://www.boundarystones.org/",
    sourceLabel: "boundarystones.org",
    links: [{ href: "#map", label: "Show the Diamond" }]
  },
  {
    id: "north",
    name: "North corner",
    subtitle: "Original federal district",
    lat: 38.99595651,
    lon: -77.04098558,
    zoom: 14,
    kind: "corner",
    summary: "The north corner of the original ten-mile-square federal district surveyed in 1791.",
    source: "https://www.boundarystones.org/",
    sourceLabel: "boundarystones.org",
    links: [{ href: "#map", label: "Show the Diamond" }]
  },
  {
    id: "east",
    name: "East corner",
    subtitle: "Original federal district",
    lat: 38.8928605,
    lon: -76.90916553,
    zoom: 14,
    kind: "corner",
    summary: "The east corner of the original ten-mile-square federal district surveyed in 1791.",
    source: "https://www.boundarystones.org/",
    sourceLabel: "boundarystones.org",
    links: [{ href: "#map", label: "Show the Diamond" }]
  }
];
