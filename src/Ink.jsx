// Glyphs share a baseline at 70. Additional paths are lifted strokes.
const letters = {
  P: [66, "M2 91 Q21 49 43 19", "M3 39 C10 12 78 -12 74 18 C70 43 34 65 11 64"],
  u: [
    46,
    "M0 70 C-7 70 5 51 13 43 C4 55 -6 81 15 65 Q25 58 36 44 C20 74 27 77 46 61",
  ],
  s: [
    34,
    "M0 61 Q11 52 16 44 C26 34 27 46 24 46 C22 36 8 48 16 57 C36 77 -9 83 8 69 Q21 61 34 58",
  ],
  a: [
    44,
    "M0 58 C14 37 34 38 27 50 C22 39 -4 62 2 69 Q8 76 31 46 C18 69 24 78 44 58",
  ],
  t: [35, "M0 58 L26 13 C-7 66 -5 86 35 57", "M0 36 Q16 31 37 31"],
  e: [44, "M0 57 C34 48 21 31 5 49 C-13 70 9 80 44 58"],
  c: [37, "M24 50 C32 24 -14 66 2 70 Q12 74 37 49"],
  o: [37, "M0 49 C-14 75 6 77 16 59 C30 35 8 40 14 52 Q20 63 37 45"],
  d: [
    46,
    "M0 45 C-15 55 -20 92 15 52 C13 31 -10 52 -7 65 Q0 75 27 35 C58 -10 32 2 15 48 Q-1 88 46 55",
  ],
  w: [57, "M4 43 Q-17 94 24 48 Q11 90 44 52 Q48 38 42 44 Q40 57 57 49"],
  r: [35, "M0 49 C11 29 -6 45 11 49 C25 51 -9 88 35 58"],
  k: [44, "M0 58 C50 -4 40 -9 18 27 L-5 71 C32 22 40 49 6 58 Q20 76 44 70"],
  p: [42, "M13 39 L-13 94 C28 4 56 53 10 69 Q-7 74 5 65 Q20 62 42 49"],
  i: [29, "M0 57 Q13 35 6 48 Q-17 90 29 50", "M15 32 l1 -2"],
  n: [48, "M0 45 L-13 70 Q24 23 16 57 Q12 78 48 63"],
  l: [28, "M0 57 C52 0 28 -8 8 32 Q-17 97 28 58"],
};

export function Word({ children }) {
  let x = 0;
  const paths = [];
  for (const char of children) {
    const [width, ...strokes] = letters[char];
    strokes.forEach((d) => paths.push({ x, d }));
    x += width;
  }
  paths.push({ x: 0, d: `M20 92 C${x * 0.4} 71 ${x * 0.82} 88 ${x + 17} 75` });
  return (
    <span
      className={"script " + children}
      style={{ "--ratio": (x + 40) / 102 }}
    >
      <span className="sr">{children}</span>
      <svg aria-hidden="true" viewBox={`-18 0 ${x + 40} 102`}>
        <defs>
          <linearGradient
            id={children + "-ink"}
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2={x}
          >
            <stop stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--pink)" />
          </linearGradient>
        </defs>
        {paths.map(({ x, d }, index) => {
          const id = children + index;
          const move = `translate(${x} 0)`;
          const width = index === paths.length - 1 ? 1.55 : 3.35;
          return (
            <g key={id} transform={move} strokeWidth={width}>
              <linearGradient
                id={id + "-shade"}
                href={`#${children}-ink`}
                gradientTransform={`translate(${-x} 0)`}
              />
              <path className="guide" d={d} />
              <mask
                id={id}
                maskUnits="userSpaceOnUse"
                x="-25"
                y="-5"
                width="600"
                height="110"
              >
                <path
                  data-track=""
                  stroke="white"
                  strokeWidth={width + 0.6}
                  d={d}
                />
              </mask>
              <path
                className="color"
                style={{ stroke: `url(#${id}-shade)` }}
                mask={`url(#${id})`}
                d={d}
              />
            </g>
          );
        })}
      </svg>
    </span>
  );
}

export function Trace({ d, kind }) {
  return (
    <svg
      aria-hidden="true"
      className={"trace " + kind}
      viewBox={kind === "flight" ? "0 0 400 100" : undefined}
    >
      <path className="guide" d={d} />
      <path className="color" data-track="" d={d} />
    </svg>
  );
}

export function Pen() {
  return (
    <svg
      id="pen"
      aria-hidden="true"
      width="220"
      height="24"
      viewBox="0 0 220 24"
    >
      <defs>
        {[
          ["lacquer", "#060e26", "#405483", "#132550", "#050a23", "#19244a"],
          ["gold", "#995818", "#fff5b5", "#e3b354", "#aa681e", "#ffe49a"],
        ].map(([id, ...colors]) => (
          <linearGradient key={id} id={id} x2="0" y2="1">
            {colors.map((c, i) => (
              <stop key={i} offset={i / 4} stopColor={c} />
            ))}
          </linearGradient>
        ))}
      </defs>
      <path
        fill="url(#gold)"
        stroke="#976222"
        strokeWidth=".45"
        d="M0 0 Q12 -3 21 -8 L36 -6 V6 L21 8 Q12 3 0 0"
      />
      <path stroke="#382613" d="M0 0H21" />
      <circle cx="21" r="1.7" />
      <path
        fill="url(#lacquer)"
        d="M32 -8 Q58 -6 76 -11 H197 Q219 -11 219 0 T197 11 H76 Q57 6 32 8Z"
      />
      <path
        fill="url(#gold)"
        d="M31 -8h4v16h-4zM74 -11h5v22h-5zM81 -11h2v22h-2zM201 -10h4v20h-4zM202 -10Q174 -14 145 -10q-6 4 3 4l54 -2z"
      />
      <path stroke="#fff" opacity=".48" d="M87 -6H192M39 -4L69 -6" />
    </svg>
  );
}
