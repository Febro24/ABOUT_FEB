"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  Copy,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { person as p, filters, projects, demo, archive } from "./data";
export const Atmosphere = dynamic(() => import("./stars"), { ssr: false });
const Network = dynamic(() => import("./network"), {
  ssr: false,
  loading: () => <p>Preparing the network…</p>,
});
export function Navigation() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <a className="logo" href="#top">
        FR<b>.</b>
      </a>
      <nav className={open ? "expanded" : ""}>
        {["About", "Experience", "Work", "Playground", "Contact"].map(
          (label) => (
            <a
              onClick={() => set(false)}
              key={label}
              href={"#" + label.toLowerCase()}
            >
              {label}
              {label === "Contact" && <ArrowUpRight size={16} />}
            </a>
          ),
        )}
      </nav>
      <button
        className="menu"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Diagram({ index }: { index: number }) {
  return (
    <div className={"diagram d" + index} aria-hidden>
      {index === 0 ? (
        <svg viewBox="0 0 360 240">
          <path
            className="trace"
            d="M178 201 C152 168 39 116 86 56 Q130 9 180 79 Q225 8 276 59 C320 131 195 172 178 201Z"
          />
          <circle cx="178" cy="201" r="6" />
        </svg>
      ) : index === 1 ? (
        <div className="scan">
          <svg viewBox="0 0 240 120">
            <path d="M15 90V52L44 42 70 13H169L198 44 225 58V90H202M162 90H78M39 90H15M65 42H176L159 23H80ZM118 23V42" />
            <circle cx="59" cy="90" r="18" />
            <circle cx="182" cy="90" r="18" />
          </svg>
          <span>VEHICLE / OCR</span>
        </div>
      ) : index === 2 ? (
        <div className="query">
          <em>How many patients visited today?</em>
          <code>
            SELECT COUNT(*)
            <br />
            FROM visits
            <br />
            WHERE date = CURRENT_DATE
          </code>
        </div>
      ) : (
        <div className="sheets">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <strong>PDF</strong>
              <hr />
              <hr />
              <hr />
              <hr />
              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
const entries = [
  ...projects.map((project) => ({
    title: project.title,
    repo: project.repo,
    summary: project.summary,
    tags: project.tags,
  })),
  ...archive.map(([title, repo, summary, tags]) => ({
    title,
    repo,
    summary,
    tags,
  })),
];
export function Work() {
  const [filter, set] = useState(0),
    [position, turn] = useState(0),
    [index, select] = useState(0),
    ref = useRef<HTMLDialogElement>(null);
  const project = projects[index];
  const entry = entries[index];
  const visible = entries.filter(
    (item) => !filter || item.tags.includes(filter),
  );
  const card = visible[position];
  const step = (direction: number) =>
    turn((value) => (value + direction + visible.length) % visible.length);
  const swipe = useRef<number | null>(null);
  function show(i: number, event: React.MouseEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : bounds.left + bounds.width / 2;
    const y = event.detail ? event.clientY : bounds.top + bounds.height / 2;
    ref.current?.style.setProperty("--tap-x", x + "px");
    ref.current?.style.setProperty("--tap-y", y + "px");
    select(i);
    ref.current?.showModal();
  }
  return (
    <section id="work">
      <div className="stage">
        <div className="workTitle">
          <small>03 / Featured work</small>
          <h2>
            Selected <i>Creations.</i>
          </h2>
        </div>
        <div className="track">
          {projects.map((a, i) => (
            <button
              key={a.repo}
              className="project"
              onClick={(event) => show(i, event)}
              style={{ "--ink": a.color } as React.CSSProperties}
            >
              <Diagram index={i} />
              <div className="projectText">
                <small>0{i + 1} / 04</small>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <div className="stack">{a.stack}</div>
                <span className="pill">
                  View case study <ArrowUpRight />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="archive">
        <a className="feature" href={demo}>
          <small>Watch EmoDraw on LinkedIn ↗</small>
          <h2>
            23,000+ <i>reactions.</i>
          </h2>
          <p>
            It started with drawing in the air. In the next version, a rabbit
            sketch came to life and responded to gestures.
          </p>
        </a>
        <section id="archive" className="deck" aria-label="Project archive">
          <div className="deckTop">
            <h3>Project archive</h3>
            <select
              aria-label="Project category"
              value={filter}
              onChange={(event) => {
                set(Number(event.target.value));
                turn(0);
              }}
            >
              {filters.map((name, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div
            className="deckCard"
            onTouchStart={(event) => {
              swipe.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (swipe.current !== null) {
                const delta = event.changedTouches[0].clientX - swipe.current;
                if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
              }
              swipe.current = null;
            }}
          >
            <div key={card.title} className="deckPage" aria-live="polite">
              <small>{filters[card.tags[0]]}</small>
              <h4>{card.title}</h4>
              <p>{card.summary}</p>
            </div>
            <button
              className="pill primary"
              aria-haspopup="dialog"
              onClick={(event) => show(entries.indexOf(card), event)}
            >
              Open project <ArrowUpRight />
            </button>
          </div>
          <div className="deckNav">
            <span>
              {String(position + 1).padStart(2, "0")} / {visible.length}
            </span>
            <button aria-label="Previous project" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </section>
      </div>
      <dialog
        className="projectSplash"
        data-lenis-prevent
        ref={ref}
        aria-labelledby="case"
      >
        <button aria-label="Close" onClick={() => ref.current?.close()}>
          <X />
        </button>
        <div className="splashContent">
          <small>
            {project?.stack ??
              entry.tags.map((tag) => filters[tag]).join(" ? ")}
          </small>
          <h3 id="case">{entry.title}</h3>
          {project ? (
            [
              ["Question", project.problem],
              ["How I built it", project.process],
              ["Outcome", project.result],
            ].map(([k, v]) => (
              <div key={k}>
                <h4>{k}</h4>
                <p>{v}</p>
              </div>
            ))
          ) : (
            <p>{entry.summary}</p>
          )}
          <a
            className="pill primary"
            href={entry.repo ? p.github + "/" + entry.repo : p.linkedin}
          >
            {entry.repo ? "View on GitHub" : "View on LinkedIn"}{" "}
            <ArrowUpRight />
          </a>
        </div>
      </dialog>
    </section>
  );
}
export function Lab() {
  const ref = useRef<HTMLElement>(null),
    [load, set] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) set(true);
      },
      { rootMargin: "1000px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="blockSection" id="playground" ref={ref}>
      <small>04 / AI Playground</small>
      <h2>
        Intelligence <i>in motion.</i>
      </h2>
      <p>Go ahead. Play with it.</p>
      <div className="lab">{load && <Network />}</div>
    </section>
  );
}
export function Contact() {
  const [status, set] = useState(""),
    [busy, pending] = useState(false),
    [copy, label] = useState("Copy email");
  return (
    <>
      <div className="links">
        <a href={"mailto:" + p.email}>{p.email}</a>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(p.email);
              label("Copied");
            } catch {
              label("Select the address to copy");
            }
          }}
        >
          <Copy size={15} />
          {copy}
        </button>
        <a href={p.linkedin}>LinkedIn ↗</a>
        <a href={p.github}>GitHub ↗</a>
        <a download href={p.resume}>
          Résumé ↓
        </a>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          pending(true);
          set("Sending…");
          try {
            const res = await fetch("/api/contact", {
              method: "POST",
              body: JSON.stringify(Object.fromEntries(new FormData(form))),
              headers: { "Content-Type": "application/json" },
            });
            if (res.ok) {
              form.reset();
              set("Message accepted. Thank you!");
            } else
              set(
                res.status === 400
                  ? "Check your email and message."
                  : res.status === 429
                    ? "Please wait a minute before retrying."
                    : "Delivery unavailable. Please use the email link above.",
              );
          } catch {
            set("Couldn’t connect. Please use the email link above.");
          } finally {
            pending(false);
          }
        }}
      >
        <div>
          <input
            type="email"
            required
            name="email"
            placeholder="Your email"
            aria-label="Your email"
            maxLength={254}
          />
          <textarea
            rows={2}
            required
            name="message"
            placeholder="What do you have in mind?"
            aria-label="Message"
            maxLength={3000}
          />
          <input type="hidden" name="company" />
        </div>
        <button className="hello" disabled={busy}>
          Say Hello <ArrowUpRight />
        </button>
      </form>
      <p role="status">{status}</p>
    </>
  );
}
