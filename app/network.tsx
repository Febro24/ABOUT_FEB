import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
const initial = [0.7, 0.2, 1];
export default function Network() {
  const [values, set] = useState(initial),
    [x, y, gain] = values,
    canvas = useRef<HTMLCanvasElement>(null);
  // Two ReLU neurons compute the absolute distance between the inputs.
  const h = [Math.max(0, x - y), Math.max(0, y - x)],
    score = gain * (h[0] + h[1]);
  useEffect(() => {
    const play = (e: Event) => {
      const t = (e as CustomEvent<number>).detail;
      set([0.5 + 0.45 * Math.sin(t * 3), 0.5 + 0.42 * Math.cos(t * 2), 1.2]);
    };
    window.addEventListener("signal", play);
    return () => window.removeEventListener("signal", play);
  }, []);
  useEffect(() => {
    const c = canvas.current!,
      ctx = c.getContext("2d");
    if (!ctx) return;
    const g = ctx,
      reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0,
      my = 0,
      dx = 0,
      dy = 0,
      id = 0;
    function pointer(e: PointerEvent) {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left - r.width / 2;
      my = e.clientY - r.top - r.height / 2;
      if (e.buttons === 1) {
        const a = mx / r.width + 0.5,
          b = my / r.height + 0.5;
        if (a < 0.3)
          set((v) =>
            v.map((n, i) =>
              i === (b < 0.5 ? 0 : 1) ? Math.min(1, Math.max(0, a / 0.3)) : n,
            ),
          );
      }
    }
    c.onpointermove = pointer;
    c.onpointerdown = pointer;
    function draw(t: number) {
      const w = c.clientWidth,
        H = c.clientHeight,
        dpr = Math.min(devicePixelRatio, 2);
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(H * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(H * dpr);
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, H);
      if (!reduce) {
        dx += (mx * 0.06 - dx) * 0.07;
        dy += (my * 0.08 - dy) * 0.07;
        g.translate(dx, dy);
      }
      const nodes = [
        [0.15, 0.28, x],
        [0.15, 0.72, y],
        [0.5, 0.28, h[0]],
        [0.5, 0.72, h[1]],
        [0.85, 0.5, score],
      ].map(([a, b, v]) => [w * a, H * b, v]);
      for (let j = 0; j < 86; j++) {
        g.fillStyle = "#a12d3666";
        g.fillRect(
          ((j * 73.7) % w) + dx * 2,
          ((j * 31.8) % H) + 6 * Math.sin(j + t * 0.001) + dy * 2,
          1.6,
          1.6,
        );
      }
      for (const [a, b] of [
        [0, 2],
        [0, 3],
        [1, 2],
        [1, 3],
        [2, 4],
        [3, 4],
      ]) {
        const [u, v, n] = nodes[a],
          [r, s] = nodes[b],
          k = Math.min(1, Math.max(0, (t % 2100) / 1050 - (a >= 2 ? 1 : 0)));
        g.beginPath();
        g.moveTo(u, v);
        g.lineTo(r, s);
        g.strokeStyle = "#a12d3677";
        g.stroke();
        g.fillStyle = "#862c32";
        g.beginPath();
        g.arc(u + k * (r - u), v + k * (s - v), 2 + n * 3, 0, 7);
        g.fill();
      }
      nodes.forEach(([u, v, n], i) => {
        g.beginPath();
        g.arc(u, v, Math.min(w * 0.079, 35), 0, 7);
        g.shadowColor = "#a12d36";
        g.shadowBlur = 12 + n * 23;
        g.fillStyle = "#f4ede2";
        g.fill();
        g.shadowBlur = 0;
        g.strokeStyle = "#a12d36";
        g.stroke();
        g.fillStyle = "#321d1b";
        g.font = "14px monospace";
        g.textAlign = "center";
        g.fillText(n.toFixed(2), u, v + 5);
        g.fillText(["X", "Y", "X − Y", "Y − X", "Score"][i], u, v - 44);
      });
      if (!reduce) id = requestAnimationFrame(draw);
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) draw(0);
    });
    io.observe(c);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
      c.onpointerdown = c.onpointermove = null;
    };
  }, [values]);
  return (
    <>
      <canvas
        ref={canvas}
        aria-label="Two input nodes feed two rectified differences and an output. Adjust inputs with the sliders or drag horizontally across the left nodes."
      />
      <div>
        <small>Interactive classifier</small>
        <h3>{score >= 0.4 ? "Far apart" : "Close together"}</h3>
        <p>
          Hand-set weights, no training. Negative differences become zero. The
          network multiplies |X − Y| by gain. A score of 0.40 or more means far
          apart.
        </p>
        {values.map((v, i) => (
          <label key={i}>
            {["X", "Y", "Gain"][i]}{" "}
            <input
              type="range"
              step=".01"
              min={i === 2 ? 0.1 : 0}
              max={i === 2 ? 2 : 1}
              value={v}
              onChange={(e) =>
                set(
                  values.map((n, j) => (j === i ? Number(e.target.value) : n)),
                )
              }
            />
            {v.toFixed(2)}
          </label>
        ))}
        <button className="pill" onClick={() => set(initial)}>
          <RotateCcw /> Reset
        </button>
      </div>
    </>
  );
}
