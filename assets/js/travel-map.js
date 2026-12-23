// The continents on this map are written with the source code of the map itself.
document.addEventListener("DOMContentLoaded", async () => {
  const term = document.getElementById("travel-map");
  const screen = term.querySelector(".term-screen");
  const canvas = screen.querySelector("canvas");
  const file = term.querySelector(".term-file");
  const [land, source] = await Promise.all([fetch(term.dataset.land).then((r) => r.json()), fetch(term.dataset.source).then((r) => r.text())]);
  const code = source.replace(/\s+/g, " ");

  const mercator = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI);
  const cell = { width: 7, height: 12 };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const places = [...document.querySelectorAll("template.travel-place")]
    .map((template) => {
      const { lat, lng, title } = template.dataset;
      return { template, title, x: parseFloat(lng), y: mercator(parseFloat(lat)) };
    })
    .filter((place) => Number.isFinite(place.x) && Number.isFinite(place.y));

  const close = () => {
    file.hidden = true;
    places.forEach((place) => place.pin.classList.remove("open"));
  };
  const open = (place) => {
    close();
    file.querySelector(".term-file-bar span").textContent = `cat ${place.name}`;
    file.querySelector(".term-file-body").replaceChildren(place.template.content.cloneNode(true));
    file.hidden = false;
    place.pin.classList.add("open");
  };
  file.querySelector("button").addEventListener("click", close);

  places.forEach((place) => {
    place.name = `${place.title
      .toLowerCase()
      .replace(/^example: /, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")}.md`;
    place.pin = document.createElement("button");
    place.pin.type = "button";
    place.pin.className = "term-pin";
    place.pin.textContent = place.name;
    place.pin.addEventListener("click", () => open(place));
    screen.append(place.pin);
  });

  // The part of the world to show, as a centre and a number of pixels per degree
  const frame = (view, width, height) => {
    if (view === "world" || !places.length) {
      return { x: 10, y: 25, scale: Math.min(width / 345, height / 215) };
    }
    const xs = places.map((place) => place.x);
    const ys = places.map((place) => place.y);
    const [left, right, bottom, top] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const scale = Math.min((width * 0.62) / Math.max(right - left, 12), (height * 0.55) / Math.max(top - bottom, 12));
    return { x: (left + right) / 2, y: (bottom + top) / 2, scale };
  };

  let run = 0;
  const draw = (view, animate) => {
    const { clientWidth: width, clientHeight: height } = screen;
    const { x, y, scale } = frame(view, width, height);
    const column = (lng) => width / 2 + (lng - x) * scale;
    const row = (lat) => height / 2 - (lat - y) * scale;

    places.forEach((place) => {
      place.pin.style.left = `${column(place.x)}px`;
      place.pin.style.top = `${row(place.y)}px`;
      place.pin.classList.toggle("left", column(place.x) > width * 0.7);
    });

    // Paint the land one pixel per character, then read back which characters are land
    const columns = Math.ceil(width / cell.width);
    const rows = Math.ceil(height / cell.height);
    const mask = new OffscreenCanvas(columns, rows).getContext("2d");
    mask.beginPath();
    land.coordinates.forEach(([ring]) => {
      ring.forEach(([lng, lat], i) => mask[i ? "lineTo" : "moveTo"](column(lng) / cell.width, row(mercator(Math.max(lat, -85))) / cell.height));
    });
    mask.fill();
    const pixels = mask.getImageData(0, 0, columns, rows).data;

    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    context.font = "11px Menlo, Consolas, monospace";
    context.textBaseline = "top";

    let letter = 0;
    let line = 0;
    const current = ++run;
    const start = performance.now();
    const write = () => {
      if (current !== run) return;
      const last = animate && !still ? Math.min(Math.ceil(((performance.now() - start) / 900) * rows), rows) : rows;
      for (; line < last; line++) {
        for (let i = 0; i < columns; i++) {
          const cover = pixels[(line * columns + i) * 4 + 3];
          if (cover > 110) {
            const character = code[letter++ % code.length];
            context.fillStyle = /[a-z]/i.test(character) ? "#3fb37f" : /[0-9"'`]/.test(character) ? "#e6c07b" : "#7fd1e0";
            context.fillText(character, i * cell.width, line * cell.height);
          } else if (i % 4 === 0 && line % 2 === 0) {
            context.fillStyle = "#22303b";
            context.fillText(".", i * cell.width, line * cell.height);
          }
        }
      }
      if (line < rows) requestAnimationFrame(write);
    };
    write();
  };

  let view = "trips";
  const buttons = term.querySelectorAll("[data-view]");
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      view = button.dataset.view;
      buttons.forEach((other) => other.setAttribute("aria-pressed", other === button));
      close();
      term.classList.toggle("world", view === "world");
      draw(view, true);
    })
  );
  draw(view, true);
  let width = screen.clientWidth;
  new ResizeObserver(() => {
    if (screen.clientWidth === width) return;
    width = screen.clientWidth;
    draw(view, false);
  }).observe(screen);
});
