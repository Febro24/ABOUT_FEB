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
import {
  Navigation,
  Work,
  Gallery,
  Contact,
  Lab,
  Atmosphere,
} from "./interactive";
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
          <div className="portrait">
            <Image
              src={p.photos.hero}
              width={1600}
              height={1200}
              preload
              alt="Feba Roy"
            />
          </div>
          <svg className="orbit" viewBox="0 0 1000 800" aria-hidden>
            <g transform="rotate(-26 500 400)" fill="none" stroke="#cfbaff">
              <path
                d="M45 400a455 158 0 0 0 910 0 M45 400a455 158 0 0 1 242-140"
                opacity=".52"
              />
              <circle r="6" cx="807" cy="517" fill="white" />
              <circle r="4" cx="88" cy="467" fill="white" />
            </g>
          </svg>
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
      <Gallery />
      <section id="contact" className="blockSection">
        <div className="duo">
          <div>
            <small>08 / Contact</small>
            <h2>
              Let’s build
              <br />
              something
              <br />
              <i>meaningful.</i>
            </h2>
            <Contact />
          </div>
          <div className="closing">
            <Image
              loading="eager"
              src={p.photos.closing}
              alt="Portrait of Feba in black"
              width={899}
              height={1599}
            />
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
