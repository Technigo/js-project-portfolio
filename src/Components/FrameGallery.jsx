import { useRef, useState } from "react";
import styled from "styled-components";
import { asset } from "../assets/asset";

// A gallery wall: every certificate hangs in a frame of its own shape.
// A click on the frame shows the certificate in full size.
const Wall = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 36px;
  padding: 0 34px 40px;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: linear-gradient(var(--surface), var(--soft) 78%);

  @media (max-width: 1150px) {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  }
`;

// Two thin wires hold the frame, long enough to keep all frames in the middle of the wall
const Hang = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 470px;

  &::before,
  &::after {
    content: "";
    flex: 1;
    width: 46%;
  }

  &::before {
    border: solid color-mix(in srgb, var(--muted) 55%, transparent);
    border-width: 0 1.5px;
  }

  @media (max-width: 760px) {
    height: auto;

    &::before,
    &::after {
      flex: none;
      height: 44px;
    }

    &::after {
      height: 22px;
    }
  }
`;

const Frame = styled.button`
  max-width: 100%;
  padding: 12px;
  border: 0;
  border-radius: 8px;
  background: linear-gradient(135deg, #4a4d52, #1c1e21 45%, #34373b);
  box-shadow:
    0 2px 3px rgba(0, 0, 0, 0.3),
    0 20px 32px rgba(0, 0, 0, 0.24);
  cursor: zoom-in;
  transition: transform 0.25s ease;

  &:hover {
    transform: scale(1.025);
  }

  /* the white mat between the frame and the paper */
  span {
    display: block;
    padding: 14px;
    border-radius: 3px;
    background: #fff;
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35);
  }

  img {
    width: auto;
    height: auto;
    max-height: 330px;
    border-radius: 3px;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Label = styled.a`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.06);

  img {
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 11px;
  }

  h2 {
    font-size: 15px;
    font-weight: 600;
    line-height: 1.3;
  }

  &:hover h2 {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  p {
    margin-top: 3px;
    font-size: 14px;
    line-height: 1.35;
    color: var(--muted);
  }
`;

const Zoom = styled.dialog`
  margin: auto;
  padding: 0;
  max-width: 96vw;
  max-height: 96vh;
  border: 0;
  background: none;
  overflow: visible;

  &::backdrop {
    background: rgba(15, 15, 18, 0.78);
  }

  > img {
    width: auto;
    height: auto;
    max-width: 94vw;
    max-height: 92vh;
    border: 14px solid #232528;
    border-radius: 18px;
    background: #fff;
  }

  button {
    position: absolute;
    top: -8px;
    right: -8px;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: #fff;
    color: #111;
    cursor: pointer;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.35);
  }
`;

export default function FrameGallery({ items, base }) {
  const dialog = useRef(null);
  const [shown, setShown] = useState(items[0]);

  const open = (item) => {
    setShown(item);
    dialog.current.showModal();
  };

  return (
    <>
      <Wall>
        {items.map((item) => (
          <div key={item.slug}>
            <Hang>
              <Frame
                type="button"
                onClick={() => open(item)}
                aria-label={`Show the certificate in full size: ${item.title}`}
              >
                <span>
                  <img src={asset(item.imgSrc)} alt="" width={item.imgSize[0]} height={item.imgSize[1]} />
                </span>
              </Frame>
            </Hang>
            <Label href={`#/${base}/${item.slug}`}>
              <img src={asset(item.logo)} alt="" />
              <div>
                <h2>{item.title}</h2>
                <p>{item.short}</p>
              </div>
            </Label>
          </div>
        ))}
      </Wall>
      <Zoom ref={dialog} aria-label={shown.title} onClick={() => dialog.current.close()}>
        <img src={asset(shown.imgSrc)} alt={shown.imgAlt} width={shown.imgSize[0]} height={shown.imgSize[1]} />
        <button type="button" aria-label="Close">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.200"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 3l12 12M15 3 3 15" />
          </svg>
        </button>
      </Zoom>
    </>
  );
}
