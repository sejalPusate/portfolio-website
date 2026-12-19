// Move the visible edge and pen together, leaving real scroll and ink untouched.
export function edgeBounce(pen) {
  const first = document.querySelector(".hero");
  const last = document.querySelector("#contact");
  const events = new AbortController();
  const options = { passive: true, signal: events.signal };
  let touchY = null,
    pull = 0,
    lastWheel = -Infinity,
    targets = [],
    animations = [];

  function reset() {
    for (const a of animations) a.cancel();
    for (const el of targets) el.style.removeProperty("translate");
    animations = [];
    targets = [];
    pull = 0;
  }
  function edgeFor(delta) {
    if (!delta || document.querySelector("dialog[open]")) return null;
    if (delta < 0 && scrollY <= 1) return first;
    if (
      delta > 0 &&
      scrollY >= document.documentElement.scrollHeight - innerHeight - 1
    )
      return last;
    return null;
  }
  function begin(edge) {
    reset();
    targets = [edge];
    if ((edge === last) === pen.classList.contains("parked")) targets.push(pen);
  }
  const distance = (delta) =>
    (-Math.min(56, innerHeight * 0.075) * delta) / (125 + Math.abs(delta));
  function spring(offset, wheel) {
    // A wheel pulse includes the outward pull. Touch starts at release.
    const frames = [
      {
        translate: "0 " + offset + "px",
        offset: wheel ? 0.25 : 0,
        easing: "cubic-bezier(.3,.1,.32,1)",
      },
      {
        translate: "0 " + -offset * 0.09 + "px",
        offset: 0.77,
        easing: "ease-out",
      },
      { translate: "0 0", offset: 1 },
    ];
    if (wheel)
      frames.unshift({ translate: "0 0", offset: 0, easing: "ease-out" });
    animations = targets.map((el) => {
      el.style.removeProperty("translate");
      return el.animate(frames, { duration: wheel ? 320 : 240 });
    });
  }
  window.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const delta =
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      const edge = edgeFor(delta);
      if (!edge || Math.abs(delta) < 3) return;
      // Ignore momentum events from the same wheel gesture instead of extending it.
      const gap = e.timeStamp - lastWheel;
      lastWheel = e.timeStamp;
      if (gap < 110) return;
      begin(edge);
      spring(distance(delta), true);
    },
    options,
  );
  window.addEventListener(
    "touchstart",
    (e) => {
      reset();
      touchY = e.touches.length === 1 ? e.touches[0].clientY : null;
    },
    options,
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length !== 1) {
        touchY = null;
        reset();
        return;
      }
      if (touchY === null) return;
      const y = e.touches[0].clientY;
      const delta = touchY - y;
      touchY = y;
      const edge = edgeFor(pull + delta);
      if (!edge) {
        reset();
        return;
      }
      if (targets[0] !== edge) begin(edge);
      pull += delta;
      for (const el of targets)
        el.style.translate = "0 " + distance(pull) + "px";
    },
    options,
  );
  function finish() {
    touchY = null;
    if (pull) spring(distance(pull), false);
  }
  window.addEventListener("touchend", finish, options);
  window.addEventListener("touchcancel", finish, options);
  return {
    reset,
    destroy() {
      events.abort();
      reset();
    },
  };
}
