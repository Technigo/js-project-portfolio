import styled from "styled-components";

// The coloured stage with a browser window in the middle.
// 1em is 1% of the stage width, so everything scales together.
const Frame = styled.div`
  container-type: inline-size;
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: inherit;
  background: ${(props) => props.$background};
`;

const Canvas = styled.div`
  position: absolute;
  inset: 0;
  font-size: 1cqw;
  line-height: 1.3;
  user-select: none;
`;

const Window = styled.div`
  position: absolute;
  top: 8em;
  left: 10em;
  width: 80em;
  height: 64em;
  overflow: hidden;
  border-radius: 2em 2em 0 0;
  background: #fff;
  box-shadow:
    0 0 0 0.12em rgba(60, 30, 60, 0.12),
    0 2.4em 6em rgba(60, 25, 70, 0.28);
`;

const Caption = styled.p`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  font-size: 2.9em;
  font-weight: 600;
  line-height: 2.75;
  text-align: center;
  color: #fff;
  animation: trailer-caption 0.45s ease-out;

  @keyframes trailer-caption {
    from {
      opacity: 0;
      transform: translateY(0.4em);
    }
  }
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9em;
  height: 5em;
  padding: 0 2em;
  border-bottom: 0.12em solid rgba(60, 30, 60, 0.1);
  background: #fbf8f5;

  i {
    width: 1.3em;
    height: 1.3em;
    border-radius: 50%;
  }

  span {
    flex: 1;
    margin-left: 1em;
    padding: 0.35em 1.1em;
    border-radius: 0.7em;
    background: rgba(60, 30, 60, 0.06);
    font-size: 1.6em;
    color: #6d5f63;
  }
`;

const Page = styled.div`
  position: relative;
  height: 59em;
`;

const Cursor = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5;
  transition: transform 0.75s cubic-bezier(0.5, 0, 0.2, 1);

  svg {
    display: block;
    width: 3.2em;
    height: 3.2em;
    filter: drop-shadow(0 0.25em 0.4em rgba(0, 0, 0, 0.35));
    transition: transform 0.12s ease;
  }

  &[data-press="true"] svg {
    transform: scale(0.8);
  }

  &::before {
    content: "";
    position: absolute;
    top: -2em;
    left: -2em;
    width: 4.6em;
    height: 4.6em;
    border-radius: 50%;
    background: rgba(214, 84, 80, 0.4);
    opacity: 0;
    transform: scale(0.3);
  }

  &[data-press="true"]::before {
    animation: trailer-press 0.45s ease-out;
  }

  @keyframes trailer-press {
    from {
      opacity: 1;
      transform: scale(0.3);
    }
    to {
      opacity: 0;
      transform: scale(1.4);
    }
  }
`;

const SoundButton = styled.button`
  pointer-events: auto;
  position: absolute;
  right: ${(props) => (props.$alone ? 12 : 58)}px;
  bottom: 12px;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.92);
  color: #111;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

  /* only the icon on the cards */
  ${(props) => props.$alone && "padding: 0 10px; font-size: 0; gap: 0;"}
`;

// On a still card: a play sign says that there is a film
const PlayCue = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 6;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  padding-left: 4px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.94);
  color: #111;
  transform: translate(-50%, -50%);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.3);
`;

const Toggle = styled.button`
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 6;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: #111;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
`;

export default function Stage({ trailer, background, url, label, controls, caption, hasSound, children }) {
  const { ref, step, playing, active, toggle, sound, toggleSound } = trailer;
  const cursor = step?.cursor;

  return (
    <Frame ref={ref} $background={background}>
      <Canvas role="img" aria-label={label}>
        <Window aria-hidden="true">
          <Bar>
            <i style={{ background: "#ed6a5e" }} />
            <i style={{ background: "#f4bf4f" }} />
            <i style={{ background: "#61c554" }} />
            <span>{url}</span>
          </Bar>
          <Page>{children}</Page>
        </Window>
        {cursor && (
          <Cursor
            aria-hidden="true"
            data-press={!!step.press}
            style={{ transform: `translate(${cursor[0]}em, ${cursor[1]}em)` }}
          >
            <svg viewBox="0 0 24 24">
              <path
                d="M4 2l15.5 11.2-7 1.1 4 7.2-3 1.6-3.9-7.3L4 20.5z"
                fill="#111"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </Cursor>
        )}
        {caption && (
          <Caption key={caption} aria-hidden="true">
            {caption}
          </Caption>
        )}
      </Canvas>
      {!controls && active === false && (
        <PlayCue aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 14 14" fill="currentColor">
            <path d="M3 1l9.500 6L3 13z" />
          </svg>
        </PlayCue>
      )}
      {hasSound && (controls || active !== false) && (
        <SoundButton type="button" $alone={!controls} onClick={toggleSound} aria-label={sound ? "Mute" : "Play sound"}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M2 6v4h2.500L8 13V3L4.500 6z" fill="currentColor" strokeLinejoin="round" />
            <path
              d={
                sound
                  ? "M10.500 6l4 4M14.500 6l-4 4"
                  : "M10.700 5.500a3.500 3.500 0 0 1 0 5M12.700 3.500a6.300 6.300 0 0 1 0 9"
              }
            />
          </svg>
          {sound ? "Mute" : "Play sound"}
        </SoundButton>
      )}
      {controls && (
        <Toggle type="button" onClick={toggle} aria-label={playing ? "Pause the trailer" : "Play the trailer"}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M2 1h3.5v12H2zM8.5 1H12v12H8.5z" : "M3 1l9.5 6L3 13z"} />
          </svg>
        </Toggle>
      )}
    </Frame>
  );
}
