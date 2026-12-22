import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { asset } from "../assets/asset";
import { reducedMotion } from "../Trailers/useTrailer";

// Every event is a conference badge on a lanyard. It can be pulled and swings back, and a click turns it over.
const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 48px 110px;
  margin-top: -20px;
`;

const Item = styled.article`
  width: min(100%, 310px);
`;

// Turns around the top end of the lanyard
const Swing = styled.div`
  transform-origin: 50% 0;
  touch-action: pan-y;
  user-select: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const Lanyard = styled.div`
  position: relative;
  width: 26px;
  height: 150px;
  margin: 0 auto;
  overflow: hidden;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.16), transparent 25% 75%, rgba(0, 0, 0, 0.16)), ${(props) => props.$color};
  color: #fff;

  span {
    position: absolute;
    top: 0;
    left: 0;
    width: 26px;
    height: 100%;
    writing-mode: vertical-rl;
    line-height: 26px;
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
  }
`;

const Clip = styled.div`
  position: relative;
  z-index: 1;
  width: 34px;
  height: 34px;
  margin: -3px auto -15px;
  border: 4px solid #9a9da3;
  border-top-width: 9px;
  border-radius: 6px 6px 15px 15px;
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.25);
`;

const Card = styled.div`
  position: relative;
  height: 440px;
  transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.4, 0.1, 0.2, 1);

  &[data-turned="true"] {
    transform: rotateY(180deg);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Face = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 34px 20px 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.14);
  backface-visibility: hidden;

  /* the hole for the clip */
  &::before {
    content: "";
    position: absolute;
    top: 11px;
    left: 50%;
    width: 52px;
    height: 10px;
    margin-left: -26px;
    border-radius: 5px;
    background: var(--bg);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .photo {
    width: 100%;
    height: 186px;
    object-fit: cover;
    border-radius: 11px;
    pointer-events: none;
  }

  .event {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 16px;
    font-size: 14px;
    line-height: 1.3;
    color: var(--muted);
  }

  .event img {
    width: 34px;
    height: 34px;
    border: 1px solid var(--line);
    border-radius: 9px;
    pointer-events: none;
  }

  .event strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
    color: var(--text);
  }

  h2 {
    margin-top: 14px;
    font-size: 25px;
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }

  .role {
    margin: auto -20px -20px;
    padding: 13px 20px;
    background: ${(props) => props.$color};
    color: #fff;
    font-weight: 600;
    text-align: center;
  }
`;

const Back = styled(Face)`
  transform: rotateY(180deg);

  h3 {
    margin-top: 8px;
    font-size: 18px;
    font-weight: 600;
  }

  ul {
    margin-top: 10px;
    padding-left: 18px;
    font-size: 14.5px;
    line-height: 1.4;
  }

  li + li {
    margin-top: 8px;
  }

  li::marker {
    color: ${(props) => props.$color};
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 26px;

  a,
  button {
    padding: 8px 14px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }

  a:hover,
  button:hover {
    border-color: var(--hover-line);
  }
`;

// The badge follows the pointer, and a spring brings it back
function useSwing() {
  const ref = useRef(null);
  const state = useRef({ angle: 0, speed: 0, pull: 0, pullSpeed: 0, held: false, frame: 0 });

  const draw = () => {
    const { angle, pull } = state.current;
    ref.current.style.transform = `rotate(${angle}deg) translateY(${pull}px)`;
  };

  const run = () => {
    const s = state.current;
    cancelAnimationFrame(s.frame);
    let last = performance.now();
    const step = (now) => {
      if (!ref.current || s.held) return;
      let time = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (; time > 0; time -= 0.004) {
        const dt = Math.min(0.004, time);
        s.speed += (-38 * s.angle - 1.9 * s.speed) * dt;
        s.angle += s.speed * dt;
        s.pullSpeed += (-260 * s.pull - 14 * s.pullSpeed) * dt;
        s.pull += s.pullSpeed * dt;
      }
      const calm = Math.abs(s.angle) < 0.03 && Math.abs(s.speed) < 0.1 && Math.abs(s.pull) < 0.1;
      if (calm) s.angle = s.speed = s.pull = s.pullSpeed = 0;
      draw();
      if (!calm) s.frame = requestAnimationFrame(step);
    };
    s.frame = requestAnimationFrame(step);
  };

  const push = (speed) => {
    if (reducedMotion()) return;
    state.current.speed += speed;
    run();
  };

  useEffect(() => {
    const s = state.current;
    return () => cancelAnimationFrame(s.frame);
  }, []);

  return { ref, state, draw, run, push };
}

function Badge({ item, base, index }) {
  const swing = useSwing();
  const start = useRef(null);
  const [turned, setTurned] = useState(false);
  const push = useRef(swing.push);

  // A small swing when the page opens
  useEffect(() => {
    push.current(index % 2 ? -26 : 26);
  }, [index]);

  const onDown = (e) => {
    if (e.button !== 0) return;
    const box = e.currentTarget.parentElement.getBoundingClientRect();
    start.current = { x: e.clientX, y: e.clientY, top: box.top, center: box.left + box.width / 2, moved: false };
  };

  const onMove = (e) => {
    const from = start.current;
    if (!from) return;
    if (!from.moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 6) return;
    if (!from.moved) {
      from.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (reducedMotion()) return;
    const s = swing.state.current;
    s.held = true;
    const angleAt = (x, y) => Math.atan2(x - from.center, Math.max(60, y - from.top));
    const turn = ((angleAt(from.x, from.y) - angleAt(e.clientX, e.clientY)) * 180) / Math.PI;
    s.angle = Math.max(-32, Math.min(32, turn));
    s.pull = Math.max(-10, Math.min(36, (e.clientY - from.y) * 0.35));
    s.speed = s.pullSpeed = 0;
    swing.draw();
  };

  const onEnd = (e) => {
    const from = start.current;
    start.current = null;
    if (!from) return;
    if (from.moved) {
      swing.state.current.held = false;
      swing.run();
    } else if (e.type === "pointerup") setTurned((now) => !now);
  };

  return (
    <Item>
      <Swing
        ref={swing.ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onEnd}
        onPointerCancel={onEnd}
        onPointerEnter={(e) => e.pointerType === "mouse" && !start.current && swing.push(e.movementX < 0 ? 14 : -14)}
      >
        <Lanyard $color={item.color} aria-hidden="true">
          <span>{`${item.title}   ·   `.repeat(3)}</span>
        </Lanyard>
        <Clip aria-hidden="true" />
        <div style={{ perspective: 1400 }}>
          <Card data-turned={turned}>
            <Face $color={item.color} aria-hidden={turned}>
              <img
                className="photo"
                src={asset(item.imgSrc)}
                alt={item.imgAlt}
                style={{ objectPosition: item.focus }}
              />
              <h2>Kausar Shangareeva</h2>
              <div className="event">
                <img src={asset(item.logo)} alt="" />
                <div>
                  <strong>{item.title}</strong>
                  {item.badge}
                </div>
              </div>
              <div className="role">Event volunteer</div>
            </Face>
            <Back $color={item.color} aria-hidden={!turned}>
              <h3>{item.pointsTitle}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="role">{item.title}</div>
            </Back>
          </Card>
        </div>
      </Swing>
      <Actions>
        <button type="button" onClick={() => setTurned(!turned)} aria-pressed={turned}>
          {turned ? "Turn back" : "What I did"}
        </button>
        <a href={`#/${base}/${item.slug}`} aria-label={`More about ${item.title}`}>
          Photos and details
        </a>
      </Actions>
    </Item>
  );
}

export default function EventBadges({ items, base }) {
  return (
    <Row>
      {items.map((item, index) => (
        <Badge key={item.slug} item={item} base={base} index={index} />
      ))}
    </Row>
  );
}
