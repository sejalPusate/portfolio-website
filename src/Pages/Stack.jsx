import { FaJava } from "react-icons/fa";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiNestjs,
  SiFastapi,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiApachekafka,
  SiDocker,
  SiGooglecloud,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
  SiExpress,
  SiPostman,
  SiPhp,
  SiWordpress,
  SiAndroidstudio,
  SiOpencv,
  SiScikitlearn,
  SiOpenai,
  SiHuggingface,
  SiReactrouter,
  SiFramer,
  SiFigma,
} from "react-icons/si";

// pgvector is a PostgreSQL extension and uses the PostgreSQL elephant here.
const groups = [
  [
    "Languages",
    [
      ["Java", FaJava, "#b83e25"],
      ["Python", SiPython, "#3572a5"],
      ["TypeScript", SiTypescript, "#3178c6"],
      ["JavaScript", SiJavascript, "#e2b400"],
    ],
  ],
  [
    "Backend",
    [
      ["NestJS", SiNestjs, "#e0234e"],
      ["FastAPI", SiFastapi, "#009688"],
      ["Node.js", SiNodedotjs, "#438b35"],
    ],
  ],
  [
    "Frontend",
    [
      ["React", SiReact, "#00a4cf"],
      ["Next.js", SiNextdotjs],
      ["Tailwind CSS", SiTailwindcss, "#06b6d4"],
    ],
  ],
  [
    "Data",
    [
      ["PostgreSQL", SiPostgresql, "#336791"],
      ["MongoDB", SiMongodb, "#249945"],
      ["pgvector", SiPostgresql, "#336791"],
    ],
  ],
  [
    "Infrastructure",
    [
      ["Kafka", SiApachekafka],
      ["Docker", SiDocker, "#1683df"],
      ["Google Cloud", SiGooglecloud, "#4285f4"],
    ],
  ],
  [
    "Other tools",
    [
      ["HTML", SiHtml5],
      ["CSS", SiCss3],
      ["Git", SiGit],
      ["GitHub", SiGithub],
      ["Express", SiExpress],
      ["Postman", SiPostman],
      ["PHP", SiPhp],
      ["WordPress", SiWordpress],
      ["Android Studio", SiAndroidstudio],
      ["OpenCV", SiOpencv],
      ["scikit-learn", SiScikitlearn],
      ["OpenAI", SiOpenai],
      ["Hugging Face", SiHuggingface],
      ["React Router", SiReactrouter],
      ["Framer Motion", SiFramer],
      ["Figma", SiFigma],
    ],
  ],
];
function Logos({ items }) {
  return (
    <ul className="tech-logos">
      {items.map(([name, Icon, color]) => (
        <li key={name}>
          <Icon aria-hidden="true" color={color} />
          {name}
        </li>
      ))}
    </ul>
  );
}
export default function Stack() {
  const [more, tools] = groups.at(-1);
  return (
    <div className="stack-layout">
      <div>
        <table className="tech-table" aria-label="Technology stack">
          <tbody>
            {groups.slice(0, -1).map(([label, items]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  <Logos items={items} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <details>
          <summary>{more}</summary>
          <Logos items={tools} />
        </details>
      </div>
      <img
        className="art"
        width="428"
        height="571"
        loading="lazy"
        src="/chip.webp"
        alt="Exploded microchip"
      />
    </div>
  );
}
