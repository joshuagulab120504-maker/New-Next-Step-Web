/* Home hero: the gold star trail painted in the artwork twinkles, star by star,
   up to the big gold star, which then flares. The glows sit exactly on the
   painted stars: their spots below are pixel positions in each image file, and
   the layer is lined up with the picture however it is cropped on screen.
   Nothing moves for people who turn motion down in their phone settings. */
(function () {
  var card = document.querySelector(".hero-card"), img = card && card.querySelector(".hero-art img");
  if (!img || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  /* [x, y] of each painted star, from the bottom of the trail up; the last is the big star */
  var SPOTS = {
    wide: { w: 1672, h: 941, trail: [[1008, 249], [1120, 220], [1151, 211], [1195, 197], [1217, 190], [1242, 180], [1282, 164], [1364, 129], [1390, 121], [1426, 103], [1459, 89]], big: [1504, 67] },
    tall: { w: 800, h: 768, trail: [[268, 203], [359, 179], [385, 172], [420, 161], [458, 147], [492, 133], [559, 106], [609, 84], [635, 73]], big: [673, 55] }
  };
  var layer = document.createElement("div");
  layer.className = "hero-glow";
  layer.setAttribute("aria-hidden", "true");
  card.appendChild(layer);
  var built = "";

  function place() {
    var set = /hero-mobile/.test(img.currentSrc || img.src) ? SPOTS.tall : SPOTS.wide;
    var key = set === SPOTS.tall ? "tall" : "wide";
    if (built !== key) {
      layer.innerHTML = set.trail.map(function (p, i) {
        return '<i style="animation-delay:' + (2 + i * 0.11).toFixed(2) + 's"></i>';
      }).join("") + "<b></b>";
      layer.style.setProperty("--trail", (set.trail.length * 0.11).toFixed(2) + "s");
      built = key;
    }
    /* Where the picture is drawn: object-fit cover, shifted by object-position */
    var c = card.getBoundingClientRect(), r = img.getBoundingClientRect();
    var s = Math.max(r.width / set.w, r.height / set.h), dw = set.w * s, dh = set.h * s;
    var pos = getComputedStyle(img).objectPosition.split(" ").map(function (v) { return parseFloat(v) / 100; });
    var ox = (r.width - dw) * (isNaN(pos[0]) ? 0.5 : pos[0]), oy = (r.height - dh) * (isNaN(pos[1]) ? 0.5 : pos[1]);
    layer.style.cssText = "left:" + (r.left - c.left) + "px;top:" + (r.top - c.top) + "px;width:" + r.width + "px;height:" + r.height + "px;--s:" + s.toFixed(3);
    var dots = layer.children;
    set.trail.concat([set.big]).forEach(function (p, i) {
      dots[i].style.left = (ox + p[0] * s) + "px";
      dots[i].style.top = (oy + p[1] * s) + "px";
    });
  }
  if (img.complete) place(); else img.addEventListener("load", place);
  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(place, 120); });
})();
