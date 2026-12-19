import edunet from "./assets/edunet.png";
import CredentialView from "./CredentialView";
import edmo from "./assets/edmo-preview.png";
import offer from "./assets/infosys-excerpt.png";
import { useEffect, useState } from "react";
import { Moon, Sun, Menu, Copy, ArrowUpRight, ArrowDown } from "lucide-react";
import { useTheme } from "./context/ThemeContext";
import { Pen, Word, Trace } from "./Ink";
import Projects from "./Pages/Projects";
import { startMotion } from "./motion";
import portrait from "./assets/portrait.png";
import read from "./assets/read.jpg";
import code from "./assets/code.jpg";
import travel from "./assets/travel.png";

const email = "sejalpusate@gmail.com";
const github = "https://github.com/sejalPusate";
const sections = ["Home", "About", "Projects", "Experience", "Contact"];
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState(null);
  const highlighted = preview ?? active;
  useEffect(() => {
    const targets = sections.map((name) =>
      document.getElementById(name.toLowerCase()),
    );
    function sync() {
      const index = targets.findLastIndex(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4,
      );
      setActive(Math.max(0, index));
    }
    function scroll() {
      setPreview(null);
      sync();
    }
    const observer = new ResizeObserver(sync);
    targets.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", sync);
    };
  }, []);
  const { theme, toggleTheme } = useTheme();
  function switchTheme(event) {
    toggleTheme();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const thumb = event.currentTarget.querySelector(".theme-thumb");
    thumb.animate(
      [
        { scale: "1 1" },
        { scale: "1.36 .78", offset: 0.35 },
        { scale: ".9 1.1", offset: 0.72 },
        { scale: "1 1" },
      ],
      { duration: 420, easing: "ease-in-out" },
    );
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a className="logo" href="#home" onClick={() => setOpen(false)}>
        SP<span>.</span>
      </a>
      <nav
        className={open ? "open" : ""}
        id="menu"
        style={{ "--selected": highlighted }}
        onPointerLeave={() => setPreview(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPreview(null);
        }}
      >
        <span className="nav-glide" aria-hidden="true" />
        {sections.map((s, i) => (
          <a
            key={s}
            href={"#" + s.toLowerCase()}
            aria-current={active === i ? "location" : undefined}
            className={highlighted === i ? "highlighted" : undefined}
            onPointerEnter={(e) => {
              if (e.pointerType !== "touch") setPreview(i);
            }}
            onFocus={() => setPreview(i)}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
              setActive(i);
              setPreview(null);
              setOpen(false);
            }}
          >
            {s}
          </a>
        ))}
      </nav>
      <div className="actions">
        <button
          className="theme-switch"
          aria-label="Dark mode"
          aria-pressed={theme === "dark"}
          onClick={switchTheme}
        >
          <span className="theme-track" aria-hidden="true">
            <span className="theme-thumb">
              <Sun />
              <Moon />
            </span>
          </span>
        </button>
        <a
          className="pill"
          href="/Sejal_Pusate_Resume_Software_Engineer.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume <ArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label="Navigation"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>
      </div>
    </header>
  );
}

function Links({ contact = false }) {
  return (
    <div className="actions">
      {contact && (
        <a className="pill" href={"mailto:" + email}>
          Email me <ArrowUpRight size={16} />
        </a>
      )}
      <a className={contact ? "pill" : ""} href={github}>
        GitHub <ArrowUpRight size={16} />
      </a>
      <a
        className={contact ? "pill" : ""}
        href="https://www.linkedin.com/in/sejalpusate/"
      >
        LinkedIn <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

function Home() {
  return (
    <section id="home">
      <div className="hero">
        <div className="split">
          <div>
            <small className="status">Open to work / Pune, India</small>
            <h1>
              <span className="hero-name">Sejal</span> <Word>Pusate</Word>
            </h1>
            <strong>Software Engineer</strong>
            <p>
              I turn “why do we still do this by hand?” into software I own from
              first sketch to production.
            </p>
            <div className="actions">
              <a className="pill" href="#projects">
                View projects <ArrowDown />
              </a>
              <a href={"mailto:" + email}>
                Email me <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <img
            className="art"
            src="/system.webp"
            width="646"
            height="780"
            alt="Exploded view of a browser, API and database"
          />
        </div>
        <div className="foot">
          <Links />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <small>02 / About</small>
      <h2>
        Beyond <Word>code</Word>
      </h2>
      <div className="split">
        <div>
          <p>
            I’m Sejal, a software engineer in Pune. I like turning messy
            problems into clear next steps, both in code and in conversation.
          </p>
          <p>
            <span id="sentence">
              What happens when an email service times out?
            </span>{" "}
            At EDMO, I tested how our APIs handled failures like this. For
            Knowvia AI, I built a way for readers to check an answer against the
            exact page it came from.
          </p>
          <p>
            I ask questions early and explain technical trade-offs in plain
            language. My adventurous side comes out when I explore a new city,
            get lost in a novel or learn a new Bharatanatyam sequence.
          </p>
          <div className="education">
            <b>B.E. Computer Engineering</b>
            <br />
            Trinity Academy of Engineering · 2026
          </div>
          <details>
            <summary>Off the clock</summary>
            <div className="photos">
              {[portrait, read, code, travel].map((src, i) => (
                <img
                  key={src}
                  loading="lazy"
                  src={src}
                  alt={["Sejal", "Reading", "Coding", "Travelling"][i]}
                />
              ))}
            </div>
            <Links />
            <a href="https://instagram.com/sejal.pusate22">
              Instagram <ArrowUpRight size={16} />
            </a>
          </details>
        </div>
        <img
          className="art"
          loading="lazy"
          width="862"
          height="518"
          src="/books.webp"
          alt="Ghungroo resting on a stack of novels"
        />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <small>04 / Experience</small>
      <h2>
        In <Word>production</Word>
      </h2>
      <div className="jobs">
        <Trace kind="timeline" d="M6 0V200" />
        <article>
          <small>Mar – Nov 2026</small>
          <div>
            <h3>EDMO</h3>
            <b>Software Development Engineer Intern</b>
            <p>
              Connected sent emails to a CRM timeline. Tested how the service
              handles timeouts and rate limits.
            </p>
            <small>
              NestJS · React · TypeScript · MongoDB · Python · Prompt
              Engineering
            </small>
            <CredentialView
              work
              title="Certificate of Achievement"
              issuer="EDMO"
              src={edmo}
            >
              <p>
                Sejal Pusate · Software Engineering Internship
                <br />
                23 March – 16 November 2026
              </p>
            </CredentialView>
          </div>
          <img
            loading="lazy"
            className="art"
            width="508"
            height="259"
            src="/mail.webp"
            alt="An envelope connected to a database"
          />
        </article>
        <article>
          <small>Nov 2025</small>
          <div>
            <h3>Infosys</h3>
            <b>Systems Engineer Trainee · Job offer</b>
            <div className="offer-excerpt">
              {" "}
              <CredentialView
                work
                issuer="Infosys"
                title="Systems Engineer Trainee"
                kind="Offer letter excerpt"
                src={offer}
              >
                <p>
                  Infosys offered Sejal Pusate the role of Systems Engineer
                  through its trainee program.
                </p>
              </CredentialView>
            </div>
          </div>
        </article>
        <article>
          <small>Feb – Mar 2025</small>
          <div>
            <h3>Edunet Foundation</h3>
            <b>MERN Stack Developer Intern</b>
            <p>Built a food ordering app with React and Express.</p>
            <CredentialView
              work
              title="Building Modern Web Applications with MERN Stack"
              issuer="Edunet Foundation"
              kind="Certificate of Completion"
              src={edunet}
            />
          </div>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the address and copy it manually.");
    }
  }
  return (
    <section id="contact">
      <small>05 / Contact</small>
      <div className="split">
        <div>
          <h2>
            Let’s <Word>talk</Word>
          </h2>
          <p>I’m available for backend and full-stack roles.</p>
          <div className="address">
            <a href={"mailto:" + email}>{email}</a>
            <button aria-label="Copy email" onClick={copy}>
              <Copy />
            </button>
          </div>
          <div role="status">{message}</div>
          <Links contact />
        </div>
        <img
          loading="lazy"
          className="art"
          width="706"
          height="460"
          src="/plane.webp"
          alt="Paper plane folded from code"
        />
      </div>
      <div className="landing">
        <Trace
          kind="flight"
          d="M390 4C291 98 245 43 283 19S318 65 182 78S84 32 110 45S76 105 9 69"
        />
        <div id="well">
          <i />
          Ink
        </div>
      </div>
      <footer className="foot">
        © {new Date().getFullYear()} Sejal Pusate
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  );
}

export default function App() {
  useEffect(startMotion, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Home />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Pen />
    </>
  );
}
