// Shared navigation and footer. Edit here and every page updates.
(function () {
  var links = [
    ["about.html", "About"],
    ["research.html", "Research"],
    ["projects.html", "Projects"],
    ["talks.html", "Papers & Talks"],
    ["cv.html", "CV"],
    ["contact.html", "Contact"]
  ];
  var here = location.pathname.split("/").pop() || "index.html";

  var nav = document.createElement("nav");
  nav.className = "nav";
  nav.innerHTML = '<div class="nav-inner"><a class="brand" href="index.html">Shreya Abhijit Patki</a>' +
    links.map(function (l) {
      return '<a href="' + l[0] + '"' + (l[0] === here ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
    }).join("") + "</div>";
  document.body.prepend(nav);

  var footer = document.createElement("footer");
  footer.innerHTML = "&copy; " + new Date().getFullYear() + " Shreya Abhijit Patki &middot; Concept inspired by " +
    '<a href="https://cecibaldoni.github.io/">Cecilia Baldoni\'s interactive city</a>';
  document.body.append(footer);

  // Brain map: link hover/focus between regions, labels and legend cards.
  var readout = document.getElementById("readout");
  if (!readout) return;
  var initial = readout.innerHTML;
  var items = document.querySelectorAll("[data-region]");

  function highlight(id) {
    items.forEach(function (el) { el.classList.toggle("active", el.dataset.region === id); });
    if (!id) { readout.innerHTML = initial; return; }
    var card = document.querySelector('.legend [data-region="' + id + '"]');
    readout.innerHTML = "<strong>" + card.dataset.anatomy + " &rarr; " + card.querySelector("b").textContent +
      "</strong><span>" + card.dataset.why + "</span>";
  }

  items.forEach(function (el) {
    ["mouseenter", "focus"].forEach(function (e) {
      el.addEventListener(e, function () { highlight(el.dataset.region); });
    });
    ["mouseleave", "blur"].forEach(function (e) {
      el.addEventListener(e, function () { highlight(null); });
    });
  });
})();
