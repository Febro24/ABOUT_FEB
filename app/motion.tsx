"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { person } from "./data";
import { Pause, Play, EyeOff, RotateCcw, X } from "lucide-react";

export default function Motion() {
  const actions = useRef({ pause() {}, exit() {}, start() {} });
  const [show, mode] = useState(false),
    [paused, pause] = useState(false),
    [hidden, hide] = useState(false);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
    const lenis = reduced
      ? null
      : new Lenis({ anchors: true, autoRaf: true, allowNestedScroll: true });
    lenis?.on("scroll", ScrollTrigger.update);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = $(".track"),
          distance = () => track.scrollWidth - track.clientWidth;
        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".stage",
            pin: true,
            start: "top top",
            end: () => "+=" + distance(),
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        function focus(e: FocusEvent) {
          if ((e.target as HTMLElement).matches(":focus-visible")) {
            const st = slide.scrollTrigger!,
              pos = st.start + (e.target as HTMLElement).offsetLeft;
            if (lenis) lenis.scrollTo(pos, { immediate: true });
            else scrollTo(0, pos);
          }
        }
        track.addEventListener("focusin", focus);
        return () => track.removeEventListener("focusin", focus);
      },
    );
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(".bio span", {
        opacity: 0.24,
        stagger: 0.08,
        scrollTrigger: {
          trigger: ".bio",
          start: "top 90%",
          end: "bottom 58%",
          scrub: true,
        },
      });
      gsap.from(".line", {
        scaleY: 0,
        transformOrigin: "top",
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 72%",
          end: "bottom 70%",
          scrub: true,
        },
      });
      gsap.from(".aboutPhoto", {
        clipPath: "inset(12% 15% 12% 15%)",
        y: 50,
        scrollTrigger: {
          trigger: "#about",
          start: "top bottom",
          end: "top 10%",
          scrub: true,
        },
      });
      gsap.from(".aboutPhoto img", {
        filter: "grayscale(1)",
        scrollTrigger: {
          trigger: "#about",
          start: "top 62%",
          end: "top 10%",
          scrub: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>("details,.blockSection h2,.awards article")
        .forEach((el) =>
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            scrollTrigger: { trigger: el, start: "top 98%" },
          }),
        );
      gsap.fromTo(
        "#playground",
        { backgroundColor: "#f4ede2" },
        {
          backgroundColor: "#ead6c8",
          scrollTrigger: {
            trigger: "#playground",
            start: "top bottom",
            end: "top 15%",
            scrub: true,
          },
        },
      );
      gsap.from(".orbit path", {
        strokeDasharray: 1900,
        strokeDashoffset: 1900,
        duration: 3,
      });
    });
    const loader = $(".loader"),
      word = $(".loader strong"),
      count = $(".loader span");
    let intro: gsap.core.Timeline | undefined,
      role = 0,
      active = false,
      hold = false,
      time = 0,
      last = 0,
      frame = 0;
    function begin() {
      intro?.kill();
      loader.hidden = false;
      const state = { progress: 0 };
      intro = gsap
        .timeline({
          onComplete: () => {
            loader.hidden = true;
          },
        })
        .set(loader, { yPercent: 0 })
        .to(
          state,
          {
            progress: 100,
            duration: 1.52,
            ease: "none",
            onUpdate: () => {
              word.textContent = [
                "Curiosity.",
                "Intelligence.",
                "Creation.",
                "FEBA ROY",
              ][Math.min(3, Math.floor(state.progress / 25))];
              count.textContent = Math.floor(state.progress) + "%";
            },
          },
          0,
        )
        .to(
          loader,
          { yPercent: -101, duration: 0.48, ease: "power3.inOut" },
          1.5,
        )
        .fromTo(
          "h1 span",
          { yPercent: 24, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.62 },
          1.55,
        )
        .fromTo(
          ".portrait img",
          { scale: 1.08 },
          { scale: 1, duration: 1 },
          1.5,
        );
    }
    function skip() {
      intro?.progress(1);
      loader.hidden = true;
    }
    const interval = reduced
      ? 0
      : window.setInterval(() => {
          if (hold) return;
          $("#role").textContent = person.roles[++role % person.roles.length];
          $("#role").animate(
            [
              { opacity: 0.67, transform: "translateY(6px)" },
              { opacity: 1, transform: "none" },
            ],
            400,
          );
        }, 3600);
    function move(e: PointerEvent) {
      if (reduced || e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement).closest<HTMLElement>(
        "a,button,summary",
      );
      gsap.to(".cursor", {
        x: e.clientX,
        y: e.clientY,
        scale: el ? 2 : 1,
        opacity: 1,
        duration: 0.23,
        overwrite: true,
      });
      if (el?.matches(".pill,.hello")) {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.1,
          y: (e.clientY - r.top - r.height / 2) * 0.15,
          duration: 0.22,
          overwrite: true,
        });
        el.onpointerleave = () => {
          gsap.to(el, { x: 0, y: 0 });
        };
      }
      if (scrollY < innerHeight) {
        const x = e.clientX / innerWidth - 0.5;
        gsap.to(".portrait img", {
          x: x * 18,
          duration: 0.7,
          overwrite: "auto",
        });
        gsap.to("h1", { x: -x * 10, duration: 0.65, overwrite: true });
      }
    }
    // Positions are measured after pinning so the sequence also fits a vertical mobile track.
    function render(t: number) {
      const y = (s: string) => $(s).getBoundingClientRect().top + scrollY;
      const work = y("#work"),
        lab = y("#playground"),
        journey = y("#experience");
      const cues = [
        [0, 0],
        [5, 0],
        [6, y("#about")],
        [8, y("#about") + Math.max(0, $("#about").offsetHeight - innerHeight)],
        [9, journey],
        [12, Math.max(journey, work - innerHeight)],
        [13, work],
        [18, Math.max(work, lab - innerHeight)],
        [19, lab],
        [22, lab + Math.max(0, $("#playground").offsetHeight - innerHeight)],
        [23, y("#contact")],
        [25, document.documentElement.scrollHeight - innerHeight],
      ];
      const i = Math.max(
          1,
          cues.findIndex(([s]) => s >= t),
        ),
        [s, a] = cues[i - 1],
        [end, b] = cues[i];
      const k = (t - s) / (end - s),
        progress = reduced ? (k === 1 ? 1 : 0) : k * k * (3 - 2 * k);
      const pos = a + (b - a) * progress;
      if (lenis) lenis.scrollTo(pos, { immediate: true, force: true });
      else window.scrollTo(0, pos);
      if (t >= 19 && t <= 22)
        window.dispatchEvent(new CustomEvent("signal", { detail: t - 19 }));
    }
    function tick(now: number) {
      if (!active || hold) return;
      time = Math.min(25, time + (now - last) / 1000);
      last = now;
      render(time);
      if (time >= 25) {
        hold = true;
        pause(true);
      } else frame = requestAnimationFrame(tick);
    }
    function start() {
      cancelAnimationFrame(frame);
      active = true;
      hold = false;
      mode(true);
      pause(false);
      lenis?.stop();
      time = 0;
      last = performance.now();
      render(0);
      if (!reduced) begin();
      frame = requestAnimationFrame(tick);
    }
    function toggle() {
      if (time >= 25) return start();
      hold = !hold;
      pause(hold);
      intro?.paused(hold);
      last = performance.now();
      cancelAnimationFrame(frame);
      if (!hold) frame = requestAnimationFrame(tick);
    }
    function exit() {
      const section =
        active && time >= 19
          ? $(time >= 23 ? "#contact" : "#playground")
          : null;
      cancelAnimationFrame(frame);
      active = hold = false;
      skip();
      mode(false);
      hide(false);
      lenis?.start();
      if (section)
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          section.scrollIntoView();
        });
    }
    actions.current = { start, pause: toggle, exit };
    function keys(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        /INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName)
      )
        return;
      if (e.key === "Escape") {
        if (active) exit();
        else skip();
      }
      if (
        e.key.toLowerCase() === "s" &&
        !document.querySelector("dialog[open]")
      )
        start();
      if (active && e.key.toLowerCase() === "h") hide((v) => !v);
      if (
        active &&
        e.code === "Space" &&
        !(e.target as HTMLElement).closest("button")
      ) {
        e.preventDefault();
        toggle();
      }
    }
    $(".loader button").onclick = skip;
    window.addEventListener("keydown", keys);
    window.addEventListener("pointermove", move);
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe($(".timeline"));
    if (new URLSearchParams(location.search).get("showcase") === "true")
      start();
    else if (!reduced && !location.hash) {
      try {
        if (!sessionStorage.getItem("intro")) {
          sessionStorage.setItem("intro", "1");
          begin();
        }
      } catch {
        skip();
      }
    }
    return () => {
      exit();
      clearInterval(interval);
      observer.disconnect();
      window.removeEventListener("keydown", keys);
      window.removeEventListener("pointermove", move);
      mm.revert();
      ctx.revert();
      lenis?.destroy();
      intro?.kill();
    };
  }, []);
  return (
    <>
      <div className="loader" hidden>
        <small>FR. &nbsp; / &nbsp; X 00.00 &nbsp; Y 00.00</small>
        <strong>Curiosity.</strong>
        <span>0%</span>
        <button>Skip ↗</button>
      </div>
      <div className="cursor" />
      {show &&
        (hidden ? (
          <button
            className="restore"
            aria-label="Show controls"
            onClick={() => hide(false)}
          />
        ) : (
          <div className="controls">
            <button
              aria-label={paused ? "Play" : "Pause"}
              onClick={() => actions.current.pause()}
            >
              {paused ? <Play /> : <Pause />}
            </button>
            <button aria-label="Replay" onClick={() => actions.current.start()}>
              <RotateCcw />
            </button>
            <button aria-label="Hide controls" onClick={() => hide(true)}>
              <EyeOff />
            </button>
            <button aria-label="Exit" onClick={() => actions.current.exit()}>
              <X />
            </button>
          </div>
        ))}
    </>
  );
}
