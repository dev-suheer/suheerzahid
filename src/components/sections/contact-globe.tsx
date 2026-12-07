"use client";

import { useEffect, useRef } from "react";
import landRows from "@/data/globe-land.json";
import styles from "./contact-globe.module.css";

type Point = { x: number; y: number; z: number };

const radians = Math.PI / 180;
const routeLift = 0.23;

function onSphere(lat: number, lon: number): Point {
  const latitude = lat * radians;
  const longitude = lon * radians;
  return {
    x: Math.cos(latitude) * Math.sin(longitude),
    y: Math.sin(latitude),
    z: Math.cos(latitude) * Math.cos(longitude),
  };
}

// Land samples derived from Natural Earth's public-domain 1:110m land outlines.
const land = landRows.flatMap((row, index) =>
  Array.from(row).flatMap((sample, column) =>
    sample === "1"
      ? [onSphere(index * 2 - 88, (column + (index % 2) * 0.5) * 360 / row.length - 180)]
      : [],
  ),
);

function makeRoute(start: Point, end: Point) {
  const angle = Math.acos(start.x * end.x + start.y * end.y + start.z * end.z);

  return Array.from({ length: 81 }, (_, index) => {
    const progress = index / 80;
    const height = 1 + Math.sin(progress * Math.PI) * routeLift;
    const from = Math.sin((1 - progress) * angle) / Math.sin(angle) * height;
    const to = Math.sin(progress * angle) / Math.sin(angle) * height;
    return {
      x: start.x * from + end.x * to,
      y: start.y * from + end.y * to,
      z: start.z * from + end.z * to,
    };
  });
}

const lahore = onSphere(31.52, 74.36);
const routes = [
  onSphere(51.51, -0.13),
  onSphere(40.71, -74.01),
  onSphere(25.20, 55.27),
  onSphere(35.68, 139.69),
  onSphere(1.35, 103.82),
  onSphere(-33.87, 151.21),
  onSphere(-1.29, 36.82),
  onSphere(-23.55, -46.63),
].map((destination) => makeRoute(lahore, destination));

export function ContactGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let angle = -49 * radians;
    let frame = 0;
    let lastTime = 0;
    let elapsed = 0;
    let visible = false;
    let drag: { id: number; x: number } | null = null;
    const tiltCos = Math.cos(18 * radians);
    const tiltSin = Math.sin(18 * radians);

    function draw() {
      if (!canvas || !context) return;

      const center = canvas.width / 2;
      // Fit the tallest route and its moving dot inside the canvas at every angle.
      const radius = center * 0.95 / (1 + routeLift);
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
      const project = ({ x, y, z }: Point) => {
        const horizontal = x * cos + z * sin;
        const depth = z * cos - x * sin;
        return {
          x: center + horizontal * radius,
          y: center - (y * tiltCos - depth * tiltSin) * radius,
          z: depth * tiltCos + y * tiltSin,
        };
      };
      const dot = (x: number, y: number, size: number) => {
        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
      };

      context.clearRect(0, 0, canvas.width, canvas.height);
      const halo = context.createRadialGradient(center, center, radius * 0.88, center, center, center);
      halo.addColorStop(0, "#3557e44d");
      halo.addColorStop(1, "#3557e400");
      context.fillStyle = halo;
      dot(center, center, center);

      const ocean = context.createRadialGradient(
        center - radius * 0.28, center - radius * 0.38, 0,
        center, center, radius,
      );
      ocean.addColorStop(0, "#172a68");
      ocean.addColorStop(0.78, "#0b1745");
      ocean.addColorStop(1, "#060c26");
      context.fillStyle = ocean;
      dot(center, center, radius);

      context.fillStyle = "#859cff";
      for (const point of land) {
        const projected = project(point);
        if (projected.z <= 0) continue;
        context.globalAlpha = 0.14 + projected.z * 0.62;
        dot(projected.x, projected.y, radius * 0.006 * Math.sqrt(projected.z));
      }
      context.globalAlpha = 1;

      const aboveHorizon = (point: Point) =>
        point.z >= 0 || Math.hypot(point.x - center, point.y - center) >= radius;

      for (const [index, route] of routes.entries()) {
        const projected = route.map(project);
        context.beginPath();
        let penDown = false;
        for (const point of projected) {
          if (!aboveHorizon(point)) {
            penDown = false;
            continue;
          }
          if (penDown) context.lineTo(point.x, point.y);
          else context.moveTo(point.x, point.y);
          penDown = true;
        }
        context.strokeStyle = "#8bafff75";
        context.lineWidth = radius * 0.005;
        context.stroke();

        const progress = (elapsed * 0.00018 + index / routes.length) % 1;
        const sample = progress * (projected.length - 1);
        const from = projected[Math.floor(sample)];
        const to = projected[Math.ceil(sample)];
        const fraction = sample % 1;
        const signal = {
          x: from.x + (to.x - from.x) * fraction,
          y: from.y + (to.y - from.y) * fraction,
          z: from.z + (to.z - from.z) * fraction,
        };
        if (aboveHorizon(signal)) {
          context.fillStyle = "#aef7ff";
          dot(signal.x, signal.y, radius * 0.013);
        }
      }

      const marker = project(lahore);
      if (marker.z > 0) {
        context.fillStyle = "#41d9ff48";
        dot(marker.x, marker.y, radius * 0.035);
        context.fillStyle = "#aef7ff";
        dot(marker.x, marker.y, radius * 0.014);
      }
    }

    function tick(time: number) {
      const delta = lastTime ? Math.min(time - lastTime, 50) : 0;
      lastTime = time;
      elapsed += delta;
      if (!drag) angle += delta * 0.00015;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function updateAnimation() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !motion.matches) frame = requestAnimationFrame(tick);
    }

    const resize = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width <= 0) return;
      canvas.width = canvas.height = Math.round(width * Math.min(window.devicePixelRatio, 2));
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });

    function startDrag(event: PointerEvent) {
      if (drag || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX };
      canvas?.setPointerCapture(event.pointerId);
    }

    function moveDrag(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      angle += (event.clientX - drag.x) * 0.012;
      drag.x = event.clientX;
      draw();
    }

    function stopDrag(event: PointerEvent) {
      if (drag?.id === event.pointerId) drag = null;
    }

    resize.observe(canvas);
    intersection.observe(canvas);
    motion.addEventListener("change", updateAnimation);
    canvas.addEventListener("pointerdown", startDrag);
    canvas.addEventListener("pointermove", moveDrag);
    canvas.addEventListener("lostpointercapture", stopDrag);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", updateAnimation);
      canvas.removeEventListener("pointerdown", startDrag);
      canvas.removeEventListener("pointermove", moveDrag);
      canvas.removeEventListener("lostpointercapture", stopDrag);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={styles.globe} />;
}
