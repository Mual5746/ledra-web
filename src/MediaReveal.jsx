import React, { useEffect, useRef } from 'react';
import { LOGO_WIDTH, LOGO_HEIGHT, MARK_SIZE, WORD_PATH } from './ledraLogo.js';

/*
 * Apple "M4"-style scroll reveal.
 * The film starts full screen. While the section is pinned, the camera zooms out of
 * the Ledra mark until the film is only visible through the mark + "ledra" wordmark.
 * Everything is drawn on one <canvas>, so the logo edges stay sharp at any zoom.
 *
 * Swap the film by changing `sources` / `poster` (any 16:9 or wider MP4/WebM works).
 */

const ROAD = 'M12 37 C12 25 30 30 30 17';           // the mark's road, in 48-unit icon space
const ICON = MARK_SIZE / 48;
// Zoom starts from a point inside the mark that is clear of the road, so the screen is
// completely filled with film at the start.
const FOCAL = { x: 38 * ICON, y: 38 * ICON };
const CLEAR_RADIUS = 8.5 * ICON;
const CENTER = { x: LOGO_WIDTH / 2, y: LOGO_HEIGHT / 2 };

const clamp01 = v => Math.min(1, Math.max(0, v));
const easeInOut = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

let logoPath = null;
function getLogoPath() {
  if (logoPath) return logoPath;
  const path = new Path2D();
  const radius = 13 * ICON;
  const mark = new Path2D();
  if (mark.roundRect) mark.roundRect(0, 0, MARK_SIZE, MARK_SIZE, radius);
  else mark.rect(0, 0, MARK_SIZE, MARK_SIZE);
  path.addPath(mark);
  path.addPath(new Path2D(WORD_PATH));
  logoPath = path;
  return path;
}

export default function MediaReveal({ sources, poster, label, onOpen }) {
  const section = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const caption = useRef(null);

  useEffect(() => {
    const el = section.current;
    const cv = canvas.current;
    const vid = video.current;
    if (!el || !cv || !vid) return undefined;
    const ctx = cv.getContext('2d');
    const posterImg = new Image();
    posterImg.src = poster;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const road = new Path2D(ROAD);
    let raf = 0;
    let visible = false;
    let size = { w: 0, h: 0, dpr: 1 };

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = { w: rect.width, h: rect.height, dpr };
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
    };

    const progress = () => {
      if (reduced.matches) return 1;
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      return travel > 0 ? clamp01(-rect.top / travel) : 1;
    };

    const draw = () => {
      const { w, h, dpr } = size;
      if (!w || !h) return;
      const p = progress();
      const e = easeInOut(clamp01((p - .06) / .64));    // 0 = full screen, 1 = logo

      // Logo scale at the end, and a start scale large enough that the clear area
      // around the focal point covers the whole screen.
      // On portrait screens (phones) the whole film is shown, fitted to the width, instead of
      // being cropped to fill the tall screen.
      const portrait = w / h < 1;
      const vw = vid.videoWidth || posterImg.naturalWidth || 16;
      const vh = vid.videoHeight || posterImg.naturalHeight || 9;
      const filmW = portrait ? w : Math.max(w, h * vw / vh);
      const filmH = portrait ? w * vh / vw : Math.max(h, w * vh / vw);
      const endScale = Math.min((Math.min(w, filmW) * .86) / LOGO_WIDTH, (Math.min(h, filmH) * .46) / LOGO_HEIGHT);
      const startScale = (Math.hypot(Math.min(w, filmW), Math.min(h, filmH)) / 2) * 1.12 / CLEAR_RADIUS;
      const scale = Math.exp(Math.log(startScale) + (Math.log(endScale) - Math.log(startScale)) * e);
      const qx = FOCAL.x + (CENTER.x - FOCAL.x) * e;
      const qy = FOCAL.y + (CENTER.y - FOCAL.y) * e;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, cv.width, cv.height);

      // 1. film (or poster until the film has a frame), "object-fit: cover"
      const ready = vid.readyState >= 2 && vid.videoWidth;
      const src = ready ? vid : (posterImg.complete && posterImg.naturalWidth ? posterImg : null);
      if (src) {
        const sw = ready ? vid.videoWidth : posterImg.naturalWidth;
        const sh = ready ? vid.videoHeight : posterImg.naturalHeight;
        const fit = (portrait ? cv.width / sw : Math.max(cv.width / sw, cv.height / sh)) * (1 + (1 - e) * .04);
        const dw = sw * fit, dh = sh * fit;
        ctx.drawImage(src, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = '#1b1d3a';
        ctx.fillRect(0, 0, cv.width, cv.height);
      }

      // 2. keep only what lies inside the logo
      const k = scale * dpr;
      ctx.setTransform(k, 0, 0, k, (w / 2 - qx * scale) * dpr, (h / 2 - qy * scale) * dpr);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fill(getLogoPath());

      // 3. cut the road and the ring around the dot out of the mark
      ctx.globalCompositeOperation = 'destination-out';
      ctx.setTransform(k * ICON, 0, 0, k * ICON, (w / 2 - qx * scale) * dpr, (h / 2 - qy * scale) * dpr);
      ctx.lineCap = 'round';
      ctx.lineWidth = 4.5;
      ctx.stroke(road);
      ctx.beginPath();
      ctx.arc(32.5, 12.5, 5.35, 0, Math.PI * 2);
      ctx.lineWidth = 1.7;
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';

      if (caption.current) caption.current.style.opacity = String(clamp01((e - .85) / .15));
    };

    const loop = () => {
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { vid.play().catch(() => {}); start(); }
      else vid.pause();
    }, { rootMargin: '100px 0px' });
    io.observe(el);

    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(cv);
    posterImg.onload = () => draw();
    resize();
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      vid.pause();
    };
  }, [poster]);

  return <section id="media" className="media-reveal" ref={section} aria-label={label}>
    <div className="media-reveal-sticky">
      <canvas ref={canvas} className="media-reveal-canvas" onClick={onOpen} aria-hidden="true"/>
      <video ref={video} className="media-reveal-video" muted loop playsInline autoPlay preload="auto" poster={poster} aria-hidden="true" tabIndex={-1}>
        {sources.map(([src, type]) => <source key={src} src={src} type={type}/>)}
      </video>
      <div className="eyebrow media-reveal-eyebrow"><i/> LEDRA I PRAKTIKEN</div>
      <button ref={caption} className="media-reveal-play" onClick={onOpen} style={{ opacity: 0 }}>Se filmen med ljud ↗</button>
    </div>
  </section>;
}
