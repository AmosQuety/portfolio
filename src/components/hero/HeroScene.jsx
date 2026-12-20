import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { ReroutingNetwork, drawNetwork } from "./reroutingNetwork";

const WARM_UP_STEPS = 400; // so the first frame already shows traffic, not an empty network
const MAX_PIXEL_RATIO = 2;
const MAX_FRAME_SECONDS = 0.05;

// Tokens are stored as "r g b" channels (see index.css), so wrap them for canvas use.
const readToken = (name) => `rgb(${getComputedStyle(document.documentElement).getPropertyValue(name).trim()})`;

const buildPalette = (highContrast) => {
  if (highContrast) {
    return {
      background: "#000",
      line: "#fff",
      node: "#fff",
      signal: "#ffff00",
      reply: "#fff",
      dropped: "#ff6b55",
      outline: "#000",
      lineAlpha: 0.45,
    };
  }
  const ink = readToken("--c-ink");
  return {
    background: readToken("--c-paper"),
    line: ink,
    node: ink,
    signal: readToken("--c-signal"),
    reply: ink,
    dropped: readToken("--c-drop"),
    outline: document.documentElement.dataset.theme === "light" ? ink : readToken("--c-paper"),
    lineAlpha: 0.16,
  };
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Full-bleed canvas behind the hero. It animates only while it is on screen, the tab is
 * visible and `animate` is true; otherwise it holds a still frame (still meaningful: the
 * dropped link and the route around it are both drawn).
 */
const HeroScene = ({ region, density, fade, animate, theme, highContrast }) => {
  const canvasRef = useRef(null);
  const stateRef = useRef({ network: null, palette: null, fade, visible: true, frame: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const state = stateRef.current;
    const ctx = canvas.getContext("2d");
    let lastTime = 0;

    const paint = () => {
      ctx.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);
      drawNetwork(ctx, state.network, state.palette, state.fade);
    };

    const shouldRun = () => animate && state.visible && !document.hidden && !prefersReducedMotion();

    const tick = (now) => {
      const seconds = lastTime ? Math.min((now - lastTime) / 1000, MAX_FRAME_SECONDS) : 0;
      lastTime = now;
      state.network.step(seconds);
      paint();
      state.frame = shouldRun() ? requestAnimationFrame(tick) : 0;
    };

    const startOrStop = () => {
      if (shouldRun() && !state.frame) {
        lastTime = 0;
        state.frame = requestAnimationFrame(tick);
      } else if (!shouldRun() && state.frame) {
        cancelAnimationFrame(state.frame);
        state.frame = 0;
      }
    };

    const rebuild = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      state.ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      canvas.width = Math.round(width * state.ratio);
      canvas.height = Math.round(height * state.ratio);
      state.network = new ReroutingNetwork(width, height, region, density);
      for (let i = 0; i < WARM_UP_STEPS; i += 1) state.network.step(1 / 50);
      paint();
      startOrStop();
    };

    state.palette = buildPalette(highContrast);
    const resizeObserver = new ResizeObserver(rebuild);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      startOrStop();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener("visibilitychange", startOrStop);

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", startOrStop);
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
    // `theme` is listed so colours are re-read from the CSS tokens after a theme switch.
  }, [region, density, animate, theme, highContrast]);

  // Dimming changes per slide; repaint the still frame so it applies even when paused.
  useEffect(() => {
    const state = stateRef.current;
    state.fade = fade;
    if (state.network && !state.frame) {
      const ctx = canvasRef.current.getContext("2d");
      ctx.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);
      drawNetwork(ctx, state.network, state.palette, fade);
    }
  }, [fade]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
};

HeroScene.propTypes = {
  region: PropTypes.shape({
    left: PropTypes.number.isRequired,
    right: PropTypes.number.isRequired,
    top: PropTypes.number.isRequired,
    bottom: PropTypes.number.isRequired,
  }).isRequired,
  density: PropTypes.number.isRequired,
  fade: PropTypes.number.isRequired,
  animate: PropTypes.bool.isRequired,
  theme: PropTypes.oneOf(["light", "dark"]).isRequired,
  highContrast: PropTypes.bool.isRequired,
};

export default HeroScene;
