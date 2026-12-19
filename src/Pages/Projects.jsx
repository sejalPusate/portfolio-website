import CredentialView from "../CredentialView";
import rag from "../assets/rag-preview.png";
import claude from "../assets/claude-preview.png";
import langchain from "../assets/langchain-preview.png";
import edmo from "../assets/edmo-preview.png";
import { ArrowUpRight, Github, ChevronDown } from "lucide-react";
import { useState, useRef, useLayoutEffect } from "react";
import {
  CodeXml,
  Server,
  Monitor,
  Database,
  Cloud,
  FileText,
  Globe,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Clock,
  Utensils,
  Layers,
} from "lucide-react";
import { Word, Trace } from "../Ink";
import py from "../assets/py.png";
import da from "../assets/da.png";
import pm from "../assets/pm.png";

const projects = [
  {
    name: "Knowvia AI",
    category: "Document search",
    description:
      "Ask a question across documents. Follow each answer back to the exact page.",
    tech: "FastAPI · pgvector · Next.js",
    repo: "AI-Document-Search-Chatbot-RAG",
  },
  {
    name: "ResumeAI",
    Example: ResumeExample,
    category: "Job applications",
    description:
      "Tailor a résumé and cover letter to a job description. Get suggestions for résumé bullets and a first draft of the letter.",
    tech: "React · Tailwind CSS · Express · Firebase · Hugging Face",
    repo: "AI-based-Resume-and-Cover-letter-Builder",
  },
  {
    name: "AI Website Summarizer Extension",
    Example: SummaryExample,
    category: "Chrome extension",
    description:
      "Get the main points of a long article without leaving the page. Open the extension in Chrome to read a short summary of the active tab.",
    tech: "JavaScript · Chrome Extensions API · OpenAI API",
    repo: "AI-Website-Summarizer-Extension",
  },
  {
    name: "Zomato Clone",
    Example: OrderExample,
    category: "Food delivery",
    description:
      "Browse restaurants, compare menus and add dishes to a cart. Sign in to place an order.",
    tech: "React · Node.js · Express · MongoDB · JWT",
    repo: "zomato-clone",
  },
];
const credentials = [
  [
    "Retrieval-Augmented Generation for Enhanced AI Outputs",
    rag,
    "IBM SkillsBuild",
  ],
  ["Claude Code 101", claude, "Anthropic"],
  [
    "Quickstart: LangChain Essentials - TypeScript",
    langchain,
    "LangChain Academy",
  ],
  ["Software Engineering Internship", edmo, "EDMO"],
  ["Python for Everybody", py],
  ["Data Analytics Professional Certificate", da],
  ["Project Management Professional Certificate", pm],
];
const stack = [
  [CodeXml, "Languages", "Java, Python, TypeScript, JavaScript"],
  [Server, "Backend", "NestJS, FastAPI, Node.js"],
  [Monitor, "Frontend", "React, Next.js, Tailwind CSS"],
  [Database, "Data", "PostgreSQL, MongoDB, pgvector"],
  [Cloud, "Infrastructure", "Kafka, Docker, Google Cloud"],
];

function Sample({ icon: Icon, title, label, menu, children }) {
  return (
    <figure className="sample">
      <figcaption>
        <b>
          <Icon size={16} aria-hidden="true" />
          {title}
        </b>
        <span>Example {label}</span>
      </figcaption>
      <aside aria-hidden="true">
        {menu.map((item, i) => (
          <div key={item} className={i === 0 ? "highlight" : ""}>
            {item}
          </div>
        ))}
      </aside>
      <div className="sample-body">{children}</div>
    </figure>
  );
}

function ResumeExample() {
  return (
    <Sample
      icon={FileText}
      title="ResumeAI"
      label="rewrite"
      menu={["Experience", "Skills", "Education", "Cover letter"]}
    >
      <div className="sample-label">Original bullet</div>
      <div className="draft">Worked on APIs.</div>
      <div className="sample-label highlight">
        <Sparkles size={14} /> Suggested bullet
      </div>
      <div className="suggestion">
        Built a REST API that lets customers track their orders in real time.
      </div>
    </Sample>
  );
}

function SummaryExample() {
  return (
    <Sample
      icon={Globe}
      title="AI Summarizer"
      label="summary"
      menu={["Current tab", "Page text", "Key points"]}
    >
      <div className="sample-label">
        <Layers size={14} /> How browser caching works
      </div>
      <ul>
        <li>Browsers save copies of files like images and stylesheets.</li>
        <li>Reusing fresh copies speeds up repeat visits.</li>
      </ul>
      <div className="sample-label highlight">
        <CheckCircle2 size={14} /> 5 min read → 2 key points
      </div>
    </Sample>
  );
}

function OrderExample() {
  return (
    <Sample
      icon={ShoppingBag}
      title="Zomato Clone"
      label="cart"
      menu={["Your cart", "Menu", "Orders"]}
    >
      <div className="sample-label">
        <Utensils size={14} /> Pune Kitchen
      </div>
      <div className="order-line">
        <span>1 × Paneer wrap</span>₹160
      </div>
      <div className="order-line">
        <span>2 × Mango lassi</span>₹120
      </div>
      <b className="order-line subtotal">
        <span>Subtotal</span>₹280
      </b>
      <div className="sample-label highlight">
        <Clock size={14} />
        Delivery in 25–30 min
      </div>
    </Sample>
  );
}

function Feature() {
  const [selected, select] = useState(0);
  const clicked = useRef(null);
  useLayoutEffect(() => {
    // Closing a taller project above can push the selected heading out of view.
    const button = clicked.current;
    if (!button) return;
    clicked.current = null;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (
      button.getBoundingClientRect().top <
        document.querySelector("header").offsetHeight ||
      panel.getBoundingClientRect().bottom > window.innerHeight
    ) {
      button.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [selected]);
  return projects.map((project, i) => {
    const open = selected === i;
    const { name, category, description, tech, repo, Example } = project;
    return (
      <div key={repo} className="row">
        <h3>
          <button
            type="button"
            className="project-switch"
            id={"project-" + i}
            aria-expanded={open}
            aria-disabled={open}
            aria-controls={"project-panel-" + i}
            onClick={(event) => {
              if (open) return;
              clicked.current = event.currentTarget;
              select(i);
            }}
          >
            <small aria-hidden="true">0{i + 1} /</small>
            {name}
            <ChevronDown aria-hidden="true" />
          </button>
        </h3>
        <div
          id={"project-panel-" + i}
          role="region"
          aria-labelledby={"project-" + i}
          hidden={!open}
        >
          <div className={Example ? "feature showcase" : "feature"}>
            {!Example && (
              <img
                className="art"
                width="293"
                height="346"
                loading="lazy"
                src="/dish.webp"
                alt=""
              />
            )}
            <div>
              <small>{category}</small>
              <p>{description}</p>
              <small className="project-tech">{tech}</small>
              {!Example && (
                <details>
                  <summary>
                    How it works <ArrowUpRight size={16} />
                  </summary>
                  Knowvia splits PDFs and TXT files into chunks that retain
                  their page references. MiniLM embeds each chunk. For each
                  question, pgvector retrieves relevant passages from that
                  user’s documents. OpenRouter generates the answer, and Knowvia
                  validates citations against the retrieved passages.
                </details>
              )}
              <a
                className="pill repo"
                aria-label={"View " + name + " on GitHub"}
                href={"https://github.com/sejalPusate/" + repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                View on GitHub
                <ArrowUpRight size={16} />
              </a>
            </div>
            {Example ? (
              <Example />
            ) : (
              <figure>
                <figcaption>
                  ◈ Knowvia AI <span>Example answer</span>
                </figcaption>
                <aside>
                  ▤ Chat
                  <br />▱ Documents
                  <br />
                  <br />
                  Files (2)
                  <br />▧ Mars.pdf
                  <br />▧ Venus.txt
                </aside>
                <div className="answer">
                  <p>How long is a year on Mars?</p>
                  <p>687 Earth days. [1]</p>
                  <span id="source">
                    ▧ Mars.pdf · p. 1<Trace kind="circle" d="M0 0" />
                  </span>
                </div>
              </figure>
            )}
          </div>
        </div>
      </div>
    );
  });
}

function Certificates() {
  return (
    <div className="split">
      <div>
        {credentials.map(([title, src, issuer = "Simplilearn"], i) => (
          <div className="credential" key={title}>
            0{i + 1}
            <div>
              <b>{title}</b>
              <br />
              {issuer}
            </div>
            <CredentialView title={title} src={src} issuer={issuer} />
          </div>
        ))}
      </div>
      <img
        className="art"
        width="687"
        height="473"
        loading="lazy"
        src="/award.webp"
        alt=""
      />
    </div>
  );
}
function Stack() {
  return (
    <div className="split">
      <div>
        {stack.map(([Icon, label, items]) => (
          <div className="tools" key={label}>
            <Icon />
            <b>{label}</b>
            {items}
          </div>
        ))}
        <details>
          <summary>Other tools</summary>HTML, CSS, Git, GitHub, Express,
          Postman, PHP, WordPress, Android Studio, OpenCV, scikit-learn, OpenAI,
          Hugging Face, React Router, Framer Motion, Figma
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
const tabs = ["Projects", "Certificates", "Tech Stack"];
export default function Projects() {
  const [active, set] = useState(0);
  function key(e) {
    const next = {
      ArrowRight: (active + 1) % 3,
      ArrowLeft: (active + 2) % 3,
      Home: 0,
      End: 2,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    set(next);
    document.getElementById("tab" + next).focus();
  }
  return (
    <section id="projects">
      <small>03 / Projects</small>
      <h2>
        Selected <Word>work</Word>
      </h2>
      <div role="tablist" aria-label="Selected work" onKeyDown={key}>
        {tabs.map((t, i) => (
          <button
            key={t}
            role="tab"
            id={"tab" + i}
            aria-controls={"panel" + i}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => set(i)}
          >
            {t}
          </button>
        ))}
      </div>
      {[Feature, Certificates, Stack].map((Panel, i) => (
        <div
          key={i}
          role="tabpanel"
          tabIndex="0"
          id={"panel" + i}
          aria-labelledby={"tab" + i}
          hidden={active !== i}
        >
          <Panel />
        </div>
      ))}
    </section>
  );
}
