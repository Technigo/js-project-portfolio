import { useEffect, useRef, useState } from "react";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Plays a list of steps in a loop. It runs only while the trailer is on the screen.
// On a card, `active` says when it plays (the mouse is over the card). On its own page it has a pause button.
// People who ask for less motion see the `still` step and no movement.
export function useTrailer(steps, still, active) {
  const ref = useRef(null);
  const [index, setIndex] = useState(() => (reducedMotion() ? still : 0));
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(() => !reducedMotion());

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // The first step is a still picture, so a card starts with the second one
  useEffect(() => {
    if (active !== undefined) setIndex(active && !reducedMotion() ? 1 : 0);
  }, [active]);

  const running = visible && playing && active !== false;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setIndex((now) => (now + 1) % steps.length), steps[index].time);
    return () => clearTimeout(timer);
  }, [running, index, steps]);

  return { ref, step: steps[index], playing, active, toggle: () => setPlaying((now) => !now) };
}

// Counts smoothly from the old number to the new one
export function useCount(target, time = 700) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / time);
      current.current = from + (target - from) * (1 - (1 - p) ** 3);
      setValue(current.current);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, time]);

  return value;
}
