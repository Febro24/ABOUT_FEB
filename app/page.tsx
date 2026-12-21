import {
  siPython,
  siCplusplus,
  siR,
  siPytorch,
  siOpencv,
  siPandas,
  siPostgresql,
  siDocker,
  siFastapi,
  siScikitlearn,
  siStreamlit,
} from "simple-icons";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { person as p, journey, skills, awards } from "./data";
import { Navigation, Work, Contact, Lab, Atmosphere } from "./interactive";
import Motion from "./motion";

export default function Home() {
  return (
    <main id="top">
      <a className="skip" href="#about">
        Skip introduction
      </a>
      <Motion />
      <section className="hero">
        <Navigation />
        <Atmosphere />
        <div className="heroBody">
          <div className="role mono">
            <span>✳</span>
            <span id="role">{p.roles[0]}</span>
          </div>
          <h1 aria-label={p.name}>
            <span>FEBA</span>
            <span>
              ROY<b>.</b>
            </span>
          </h1>
          <div className="heroSketch" aria-hidden="true">
            <svg
              viewBox="0 0 480 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="pad"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="#ad8672" />
                </pattern>
              </defs>
              <g transform="rotate(-6 240 200)">
                <rect
                  x="42"
                  y="36"
                  width="382"
                  height="315"
                  rx="4"
                  fill="#d9bfaa"
                  transform="rotate(4 240 200)"
                />
                <rect
                  x="37"
                  y="28"
                  width="382"
                  height="315"
                  rx="4"
                  fill="#fff8e9"
                  stroke="#ac8b78"
                />
                <rect
                  x="37"
                  y="28"
                  width="382"
                  height="315"
                  fill="url(#pad)"
                  opacity=".4"
                />
                <path
                  d="M158 19l119 2-2 26-118-3z"
                  fill="#d4b78c"
                  opacity=".8"
                />
                <text
                  x="60"
                  y="70"
                  fill="#842b32"
                  fontSize="13"
                  fontFamily="monospace"
                >
                  EmoDraw / gesture study
                </text>
                <g
                  className="rabbit"
                  stroke="#932a34"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path
                    id="rabbitLine"
                    pathLength="1"
                    d="M124 244 C99 244 99 213 117 211 C124 209 128 215 130 219 C139 183 161 165 194 162 C192 145 179 113 179 89 C180 63 200 84 211 108 L228 143 C228 122 232 88 241 78 C258 60 259 91 255 111 L249 146 C269 148 282 157 289 173 Q310 181 298 191 Q291 203 270 203 C262 223 246 237 224 243 Q241 250 230 255 L155 255 Q133 257 124 244 Z"
                  />
                  <path d="M169 239q28-9 13-29m92-23 23-5m-23 10 26 1m-64-62 10-34m-34 32-18-33" />
                  <circle cx="273" cy="171" r="3" fill="#932a34" />
                </g>
                <path
                  d="M113 267q77-8 161-1m-134 5q56-4 99-2"
                  stroke="#ab8272"
                  strokeLinecap="round"
                />
                <g fill="#932a34">
                  <path d="M331 112l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" />
                  <circle cx="352" cy="111" r="2" />
                </g>
                <circle className="inkTip" r="4" fill="#bc323c">
                  <animateMotion
                    dur="5s"
                    repeatCount="indefinite"
                    keyPoints="0;1;1"
                    keyTimes="0;.72;1"
                    calcMode="linear"
                  >
                    <mpath href="#rabbitLine" />
                  </animateMotion>
                </circle>
                <text
                  x="60"
                  y="315"
                  fill="#842b32"
                  fontFamily="Instrument Serif,serif"
                  fontStyle="italic"
                  fontSize="23"
                >
                  Draw a rabbit in the air.
                </text>
              </g>
            </svg>
          </div>
          <div className="pitch">
            <h2>
              {p.headline}
              <br />
              <i>{p.accent}</i>
            </h2>
            <p>{p.intro}</p>
            <div className="flex gap-3 actions">
              <a className="pill primary" href="#work">
                Explore My Work <ArrowUpRight />
              </a>
              <a className="pill" download href={p.resume}>
                Download Resume <ArrowDown />
              </a>
            </div>
          </div>
        </div>
        <div className="heroFoot mono">
          <a href="#about">
            <ArrowDown size={15} /> Scroll to discover
          </a>
          <span>Kerala, India &nbsp; / &nbsp; IST</span>
        </div>
      </section>
      <section id="about" className="blockSection duo">
        <div className="aboutPhoto">
          <Image
            fill
            sizes="(max-width:760px) 100vw,45vw"
            src={p.photos.about}
            alt="Feba sitting on sunlit steps"
          />
          <Atmosphere />
        </div>
        <div>
          <small>01 / About me</small>
          <h2>
            More than
            <br />
            <i>just code.</i>
          </h2>
          <p className="bio">
            {p.bio.split(" ").map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </p>
          <dl>
            {[
              ["Based in", p.location],
              ["Studying", p.education],
              ["Interests", p.interests],
              ["Languages", p.languages],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="blockSection duo" id="experience">
        <div className="stickyTitle">
          <small>02 / My journey</small>
          <h2>
            Becoming<i>.</i>
          </h2>
          <p>Every experience shaped the way I build today.</p>
        </div>
        <div className="timeline">
          <div className="line" />
          {journey.map(([date, role, org, info], i) => (
            <details key={role} open={i === 4}>
              <summary>
                <small>{date}</small>
                <h3>{role}</h3>
                <p>{org}</p>
              </summary>
              <p>{info}</p>
            </details>
          ))}
        </div>
      </section>
      <Work />
      <Lab />
      <section className="blockSection duo">
        <div>
          <small>05 / Expertise</small>
          <h2>
            My creative
            <br />
            <i>toolkit.</i>
          </h2>
          <div className="icons">
            {[
              siPython,
              siCplusplus,
              siR,
              siPytorch,
              siOpencv,
              siPandas,
              siPostgresql,
              siDocker,
              siFastapi,
              siScikitlearn,
              siStreamlit,
            ].map((icon) => (
              <svg
                key={icon.slug}
                viewBox="0 0 24 24"
                role="img"
                style={{ "--brand": "#" + icon.hex } as React.CSSProperties}
              >
                <title>{icon.title}</title>
                <path d={icon.path} />
              </svg>
            ))}
          </div>
        </div>
        <dl>
          {skills.map(([title, ...items]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="blockSection">
        <small>06 / Recognition</small>
        <h2>
          Beyond the
          <br />
          <i>classroom.</i>
        </h2>
        <div className="awards">
          {awards.map(([year, title, place, desc]) => (
            <article key={title}>
              <small>
                {year} / {place}
              </small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="blockSection">
        <div className="duo">
          <div>
            <small>07 / Contact</small>
            <h2>
              Let’s build
              <br />
              something
              <br />
              <i>meaningful.</i>
            </h2>
          </div>
          <div className="contactDetails">
            <Contact />
          </div>
        </div>
        <footer>
          <span>© {p.name} 2026</span>
          <span>Designed with curiosity. Built with purpose.</span>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </section>
    </main>
  );
}
