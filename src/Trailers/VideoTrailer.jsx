import { useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { asset } from "../assets/asset";
import Stage from "./Stage";
import { reducedMotion } from "./useTrailer";

const Video = styled.video`
  display: block;
  width: 100%;
  height: 53.7em;
  object-fit: cover;
  background: #000;
`;

// The picture on a still card. It lies over the video, which waits below with its first moving picture.
const Poster = styled.img`
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
  height: 53.7em;
  object-fit: cover;
`;

// The same controls as useTrailer, but the video keeps the time
function useVideo(active, start) {
  const ref = useRef(null);
  const video = useRef(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const [time, setTime] = useState(start);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const rewind = useCallback(() => {
    video.current.currentTime = start;
    setTime(start);
  }, [start]);

  const running = visible && playing && active !== false;

  useEffect(() => {
    if (running) video.current.play().catch(() => {});
    else video.current.pause();
  }, [running]);

  // When the mouse leaves the card, the film goes back to its first moving picture, ready to start at once
  useEffect(() => {
    if (active !== false) return;
    setSound(false);
    rewind();
  }, [active, rewind]);

  // Browsers only start videos without sound, so the visitor turns it on. The film then starts again.
  const toggleSound = () => {
    if (!sound) {
      rewind();
      setPlaying(true);
    }
    setSound(!sound);
  };

  return {
    ref,
    video,
    time,
    setTime,
    rewind,
    playing,
    active,
   
    toggle: () => setPlaying((now) => !now),
    sound,
    toggleSound,
  };
}

// A film of the real site or game. The data is in src/data/trailersData.json,
// and each caption starts at a second in the video.
export default function VideoTrailer({ name, film, controls, active }) {
  const trailer = useVideo(active, film.start);
  const caption = film.captions.findLast(([start]) => trailer.time >= start)[1];

  return (
    <Stage
      trailer={trailer}
      controls={controls}
      hasSound={film.sound}
      caption={caption}
      url={film.url}
      background={film.background}
      label={film.label}
    >
      <Video
        ref={trailer.video}
        src={asset(`/Trailers/${name}.mp4`)}
        muted={!trailer.sound}
        loop
        playsInline
        preload="auto"
        onLoadedMetadata={trailer.rewind}
        onTimeUpdate={(event) => trailer.setTime(event.currentTarget.currentTime)}
      />
      {active === false && <Poster src={asset(`/Trailers/${name}.webp`)} alt="" />}
    </Stage>
  );
}
