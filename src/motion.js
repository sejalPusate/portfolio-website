import { edgeBounce } from "./edgeBounce";
import Lenis from "lenis";

const one = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const clamp = (n) => Math.max(0, Math.min(1, n));
const mix = (a, b, t) => a + (b - a) * t;
const rect = (el) => el.getBoundingClientRect();

function pathTrack(path) {
  const length = path.getTotalLength();
  const guide = path.closest("g")?.querySelector(".guide") || path;
  path.style.strokeDasharray = length;
  return {
    length,
    angle: -32,
    point(t) {
      const { x, y } = path.getPointAtLength(length * t);
      return new DOMPoint(x, y).matrixTransform(guide.getScreenCTM());
    },
    paint(t) {
      path.style.strokeDashoffset = length * (1 - t);
      path.style.visibility = t ? "visible" : "hidden";
    },
  };
}

// Use native word wrapping as the source of truth for line breaks.
function measureLines() {
  const sentence = one("#sentence");
  const text = sentence.textContent;
  sentence.replaceChildren();
  const words = text.split(" ").map((word, i) => {
    const span = document.createElement("span");
    span.textContent = word;
    if (i) sentence.append(" ");
    sentence.append(span);
    return span;
  });
  const lines = [];
  for (const word of words) {
    const top = word.offsetTop;
    if (lines.at(-1)?.top !== top) lines.push({ top, words: [] });
    lines.at(-1).words.push(word.textContent);
  }
  sentence.replaceChildren();
  return lines.map(({ words }, i) => {
    const span = document.createElement("span");
    span.className = "line";
    span.textContent = words.join(" ");
    const marker = document.createElement("i");
    const ink = document.createElement("span");
    ink.setAttribute("aria-hidden", "true");
    ink.className = "reveal";
    ink.textContent = span.textContent;
    span.append(marker, ink);
    if (i) sentence.append(" ");
    sentence.append(span);
    return {
      length: rect(span).width,
      angle: -12,
      point(t) {
        const box = rect(span);
        return { x: box.left + t * box.width, y: rect(marker).top - 2 };
      },
      paint(t) {
        ink.style.clipPath = `inset(-6px ${(1 - t) * 100}% -6px 0)`;
      },
    };
  });
}

function route() {
  const H = innerHeight;
  const max = document.documentElement.scrollHeight - H;
  const top = (s) => rect(one(s)).top + scrollY;
  // Only date markers are timeline endpoints. Dialog headings also contain small labels.
  const dates = all(".jobs > article > small");
  const dy = Math.max(0, rect(dates.at(-1)).top - rect(dates[0]).top);
  const timeline = one(".jobs > .timeline");
  timeline.style.height = dy + "px";
  timeline
    .querySelectorAll("path")
    .forEach((path) => path.setAttribute("d", "M6 0v" + dy));
  const chip = rect(one("#source"));
  const rx = chip.width / 2 + 10,
    ry = chip.height / 2 + 8;
  all(".circle path").forEach((p) =>
    p.setAttribute(
      "d",
      `M-10 ${chip.height / 2}a${rx} ${ry} 0 1 1 ${rx * 2} 0a${rx} ${ry} 0 1 1 ${-rx * 2} 0`,
    ),
  );
  const lines = measureLines();
  const sequence = [];
  function add(start, end, track) {
    sequence.push({ start, end, ...track });
  }
  function group(start, end, tracks) {
    const gap =
      tracks.length > 1 ? ((end - start) * 0.16) / (tracks.length - 1) : 0;
    const unit =
      (end - start - gap * (tracks.length - 1)) /
      tracks.reduce((sum, t) => sum + t.length, 0);
    for (const track of tracks) {
      add(start, start + track.length * unit, track);
      start += track.length * unit + gap;
    }
  }
  function word(id, start, end, home = false) {
    const tracks = all("#" + id + " .script [data-track]").map(pathTrack);
    const underline = tracks.pop();
    group(start, home ? (end * 0.73) / 0.94 : mix(start, end, 0.78), tracks);
    add(home ? (end * 0.82) / 0.94 : mix(start, end, 0.87), end, underline);
  }
  const hero = one("#home").offsetHeight - one(".hero").offsetHeight;
  word("home", hero * 0.08, hero * 0.94, true);
  const zone = (id) =>
    Math.max(
      top(id) - H * 0.7,
      top(id + " .script svg") +
        rect(one(id + " .script svg")).height * 0.74 -
        H * 0.96,
    );
  const about = zone("#about");
  word("about", about, about + H * 0.26);
  group(about + H * 0.32, about + H * 0.54, lines);
  const projects = zone("#projects");
  word("projects", projects, projects + H * 0.35);
  if (chip.width) {
    const end = Math.max(projects + H * 0.57, top("#source") - H * 0.7);
    add(
      Math.max(projects + H * 0.42, end - H * 0.18),
      end,
      pathTrack(one(".circle .color")),
    );
  }
  const exp = zone("#experience");
  word("experience", exp, exp + H * 0.32);
  add(
    Math.max(exp + H * 0.39, top(".timeline") - H * 0.78),
    Math.max(exp + H * 0.59, top(".timeline") + dy - H * 0.8),
    pathTrack(one(".timeline .color")),
  );
  const contact = zone("#contact");
  const landing = pathTrack(one(".flight .color"));
  const room = max + H - scrollY - landing.point(1).y;
  const flightEnd = max - Math.min(H * 0.11, room * 0.44);
  const flightStart = Math.max(
    contact + H * 0.34,
    max - Math.min(H * 0.22, room * 0.98),
  );
  word("contact", contact, contact + H * 0.29);
  add(flightStart, flightEnd, landing);
  const dock = {
    angle: -50,
    point() {
      const mouth = rect(one("#well i"));
      return { x: mouth.left + mouth.width / 2, y: mouth.top + 6 };
    },
  };
  add(max, max, dock);
  return { sequence, stops: [0, hero, about, projects, exp, contact, max] };
}

function render(tracks, y, pen, docked) {
  const i = tracks.findIndex((t) => t.end >= y);
  const current = tracks[i < 0 ? tracks.length - 1 : i];
  let { angle } = current;
  let lift = 0;
  let point;
  if (y < current.start && i > 0) {
    const previous = tracks[i - 1];
    const t = clamp((y - previous.end) / (current.start - previous.end));
    const a = previous.point(1),
      b = current.point(0);
    const ease = t * t * (3 - 2 * t);
    lift = Math.sin(Math.PI * t);
    const transit =
      current.start - previous.end > innerHeight * 0.15 &&
      current.start !== current.end;
    // Compensate for document travel during long glides between chapters.
    const x = transit
      ? mix(mix(a.x, b.x, ease), innerWidth * 0.026, lift ** 2)
      : mix(a.x, b.x, ease);
    const height = Math.min(
      transit ? 45 : 95,
      Math.hypot(a.x - b.x, a.y - b.y) * 0.24,
    );
    point = { x, y: mix(a.y, b.y, t) - height * lift };
    angle = mix(previous.angle, angle, ease) - 9 * lift;
  } else
    point = current.point(
      current.start === current.end
        ? 1
        : clamp((y - current.start) / (current.end - current.start)),
    );
  const length =
    innerWidth <= 768
      ? Math.min(120, Math.max(80, innerWidth * 0.25))
      : Math.min(230, Math.max(150, innerWidth * 0.15));
  for (const track of tracks) {
    if (!track.paint) continue;
    const progress = clamp((y - track.start) / (track.end - track.start));
    if (progress !== track.progress) track.paint(progress);
    track.progress = progress;
  }
  if (docked) point.y += scrollY;
  pen.style.transform = `translate3d(${point.x}px,${point.y}px,0) rotate(${angle}deg) scale(${(length / 220) * (1 + lift * 0.04)})`;
  pen.style.filter = `drop-shadow(2px ${2 + lift * 5}px ${1 + lift * 3}px #0c102d40)`;
}

export function startMotion() {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const pen = one("#pen");
  const sentence = one("#sentence");
  const text = sentence.textContent;
  // Keep the furthest chapter and fraction across resizes and tab changes.
  // A completed run belongs to this mount, never to browser storage.
  let chapter = 0,
    fraction = 0,
    stops;
  function advance(y) {
    const end = stops.length - 1;
    // Fractional zoom and smooth scrolling can leave a small gap at the edge.
    if (y >= stops[end] - 2) chapter = end;
    if (chapter === end) return stops[end];
    while (chapter < end && y >= stops[chapter + 1] - 0.5) {
      chapter++;
      fraction = 0;
    }
    if (chapter === end) return stops[end];
    const start = stops[chapter],
      next = stops[chapter + 1];
    fraction = Math.max(fraction, clamp((y - start) / (next - start)));
    return mix(start, next, fraction);
  }
  let dirty = true,
    frame,
    tracks,
    last,
    engine,
    bounce,
    disposed = false;
  const invalidate = () => {
    dirty = true;
  };
  const observer = new ResizeObserver(invalidate);
  all(
    "section,.hero,#projects .work svg,[role=tabpanel],article,#source",
  ).forEach((el) => observer.observe(el));
  function clear() {
    document.body.classList.remove("writing");
    sentence.textContent = text;
    all("[data-track]").forEach((path) => path.removeAttribute("style"));
    bounce?.destroy();
    bounce = null;
    engine?.destroy();
    engine = null;
  }
  function reset() {
    clear();
    if (!media.matches) {
      bounce = edgeBounce(pen);
      engine = new Lenis({
        autoRaf: false,
        lerp: 0.09,
        syncTouch: false,
        prevent: (el) => el.tagName === "DIALOG",
      });
    }
    invalidate();
  }
  function tick(time) {
    engine?.raf(time);
    const y = scrollY;
    if (dirty || y !== last) {
      bounce?.reset();
      if (engine) {
        try {
          if (dirty) {
            sentence.textContent = text;
            ({ sequence: tracks, stops } = route());
            document.body.classList.add("writing");
          }
          const frontier = advance(y);
          const docked = chapter === stops.length - 1;
          // A fixed pen would float over earlier sections on the way back.
          // Resume only when we reach the furthest written point again.
          pen.style.visibility = !docked && y < frontier - 1 ? "hidden" : "";
          if (
            dirty ||
            (!docked && y >= frontier - 0.001) ||
            (docked && !pen.classList.contains("parked"))
          ) {
            pen.classList.toggle("parked", docked);
            render(tracks, frontier, pen, docked);
          }
        } catch (error) {
          clear();
          console.error(error);
        }
      }
      last = y;
      dirty = false;
    }

    frame = requestAnimationFrame(tick);
  }
  function init() {
    if (disposed) return;
    media.addEventListener("change", reset);
    window.addEventListener("resize", invalidate);
    reset();
    tick(performance.now());
  }
  document.fonts.ready.then(init);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    media.removeEventListener("change", reset);
    window.removeEventListener("resize", invalidate);
    clear();
  };
}
