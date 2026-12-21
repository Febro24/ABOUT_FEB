import { useEffect, useRef } from "react";
import {
  BufferGeometry,
  Float32BufferAttribute,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three";
export default function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      parent = c.parentElement!,
      about = parent.classList.contains("aboutPhoto");
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !c.getContext("webgl2")
    )
      return;
    const renderer = new WebGLRenderer({ canvas: c, alpha: true }),
      scene = new Scene(),
      camera = new PerspectiveCamera(54, 1, 0.1, 8);
    camera.position.z = 2;
    const xyz: number[] = [],
      lines: number[] = [];
    for (let i = 0; i < (innerWidth < 700 ? 105 : 210); i++) {
      const pt = [
        Math.random() * 4 - 2,
        Math.random() * 2.3 - 1.15,
        Math.random() * 0.55,
      ];
      for (let j = 0; j < xyz.length; j += 3)
        if (
          Math.hypot(pt[0] - xyz[j], pt[1] - xyz[j + 1], pt[2] - xyz[j + 2]) <
          0.24
        )
          lines.push(...pt, ...xyz.slice(j, j + 3));
      xyz.push(...pt);
    }
    function geo(data: number[]) {
      return new BufferGeometry().setAttribute(
        "position",
        new Float32BufferAttribute(data, 3),
      );
    }
    const dots = new Points(
      geo(xyz),
      new PointsMaterial({
        color: 0xa12d36,
        size: 0.006,
        transparent: true,
        opacity: 0.76,
      }),
    );
    const edges = new LineSegments(
      geo(lines),
      new LineBasicMaterial({
        color: 0xb55a50,
        transparent: true,
        opacity: 0.2,
      }),
    );
    scene.add(dots, edges);
    const resize = new ResizeObserver(() => {
      camera.aspect = c.clientWidth / c.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(c.clientWidth, c.clientHeight, false);
    });
    resize.observe(c);
    let x = 0,
      y = 0,
      last = 0;
    function move(e: PointerEvent) {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
      parent.style.setProperty("--light", e.clientX + "px");
    }
    parent.addEventListener("pointermove", move);
    function draw(t: number) {
      if (t - last < 32) return;
      last = t;
      camera.position.x += (x * 0.22 - camera.position.x) * 0.05;
      camera.position.y += (-y * 0.14 - camera.position.y) * 0.05;
      scene.rotation.y = Math.sin(t * 0.0003) * 0.12;
      scene.rotation.z = Math.cos(t * 0.0002) * 0.04;
      if (about)
        scene.scale.setScalar(
          1 +
            Math.max(0, parent.getBoundingClientRect().top / innerHeight) * 1.7,
        );
      renderer.render(scene, camera);
    }
    const io = new IntersectionObserver(([entry]) =>
      renderer.setAnimationLoop(entry.isIntersecting ? draw : null),
    );
    io.observe(c);
    return () => {
      parent.removeEventListener("pointermove", move);
      io.disconnect();
      resize.disconnect();
      renderer.setAnimationLoop(null);
      for (const a of [dots, edges]) {
        a.geometry.dispose();
        a.material.dispose();
      }
      renderer.dispose();
    };
  }, []);
  return <canvas aria-hidden className="stars" ref={ref} />;
}
