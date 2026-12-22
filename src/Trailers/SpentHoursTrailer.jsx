import styled from "styled-components";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { asset } from "../assets/asset";
import Stage from "./Stage";
import { useCount, useTrailer } from "./useTrailer";

// Invented films: real posters belong to the studios. See public/Trailers/posters/SOURCES.md
const titles = [
  { name: "Cloud Whale", info: "2026 · 1h 46m", minutes: 106, poster: "whale" },
  { name: "Midnight Lap", info: "2025", poster: "lap" },
  { name: "Bakery Run", info: "2026 · 1h 13m", minutes: 73, poster: "bakery" },
  { name: "Red Orbit", info: "2024", poster: "orbit" },
  { name: "Lantern Road", info: "2025 · 1h 35m", minutes: 95, poster: "lantern" },
];

// The second row is only partly visible, so it has no names
const more = ["thunder", "tide", "lantern", "whale", "lap"];

// The trailer starts in the middle of a long list
const BEFORE = { titles: 43, minutes: 107.5 * 60 };

const POSTER_X = (i) => 14 + i * 14.8 + 6.4;
const ANALYTICS = [79, 16.8];

// cursor: place on the stage. picked: titles marked as watched.
const steps = [
  { time: 1300, view: "home", cursor: [70, 58], picked: [] },
  { time: 800, view: "home", cursor: [50, 46.5], picked: [] },
  { time: 260, view: "home", cursor: [50, 46.5], picked: [], press: true },
  { time: 1500, view: "app", cursor: [50, 46.5], picked: [] },
  { time: 800, view: "app", cursor: [POSTER_X(0), 47], picked: [] },
  { time: 900, view: "app", cursor: [POSTER_X(0), 47], picked: [0], press: true },
  { time: 750, view: "app", cursor: [POSTER_X(2), 49], picked: [0] },
  { time: 900, view: "app", cursor: [POSTER_X(2), 49], picked: [0, 2], press: true },
  { time: 750, view: "app", cursor: [POSTER_X(4), 47], picked: [0, 2] },
  { time: 900, view: "app", cursor: [POSTER_X(4), 47], picked: [0, 2, 4], press: true },
  { time: 900, view: "app", cursor: ANALYTICS, picked: [0, 2, 4] },
  { time: 260, view: "app", cursor: ANALYTICS, picked: [0, 2, 4], press: true },
  { time: 4600, view: "result", cursor: [86, 58], picked: [0, 2, 4] },
  { time: 2600, view: "end", cursor: [86, 58], picked: [] },
];
const STILL = 12;

const View = styled.div`
  position: absolute;
  inset: 0;
  color: #4a332c;
  background: ${(props) => props.$background};
  opacity: 0;
  transform: scale(1.02);
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;

  &[data-on="true"] {
    opacity: 1;
    transform: none;
  }

  h3,
  b,
  em {
    font-family: "Instrument Serif", Georgia, serif;
    font-weight: 400;
  }

  h3 {
    line-height: 1.05;
    letter-spacing: -0.02em;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8em;

  img {
    width: 3.6em;
    height: 3.6em;
  }

  em {
    font-size: 2.9em;
    line-height: 1;
  }
`;

const Home = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 4em;
  text-align: center;
  color: #fff;

  h3 {
    margin-top: 0.75em;
    font-size: 7.4em;
  }

  p {
    margin-top: 1em;
    font-size: 1.75em;
    opacity: 0.95;
  }

  > span {
    margin-top: 1.3em;
    padding: 0.8em 1.7em;
    border-radius: 99em;
    background: #fff;
    color: #4a332c;
    font-size: 1.8em;
    font-weight: 600;
    box-shadow: 0 0.6em 1.6em rgba(80, 30, 90, 0.25);
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 7.6em;
  padding: 0 2.4em;
  border-bottom: 0.12em solid rgba(120, 80, 50, 0.12);
  background: rgba(255, 249, 238, 0.85);

  > div:last-child {
    display: flex;
    gap: 0.9em;
  }
`;

const Pill = styled.span`
  display: flex;
  align-items: center;
  gap: 0.6em;
  height: 2.7em;
  padding: 0 0.85em;
  border: 0.06em solid rgba(120, 80, 50, 0.16);
  border-radius: 1.2em;
  background: ${(props) => props.$color};
  font-size: 1.3em;
  font-weight: 700;
  letter-spacing: 0.03em;

  b {
    min-width: 1.2em;
    font-size: 1.5em;
    line-height: 1;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
`;

const Shelf = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 12.8em);
  gap: 2em;
  margin: 2.6em 4em 0;
`;

const Poster = styled.div`
  strong {
    display: block;
    margin-top: 0.6em;
    font-size: 1.5em;
    white-space: nowrap;
  }

  small {
    font-size: 1.25em;
    color: #8a746b;
  }

  > div {
    position: relative;
    height: 19em;
    overflow: hidden;
    border-radius: 1.4em;
    background: #eadfce;
    box-shadow: 0 0.8em 1.8em rgba(90, 50, 40, 0.2);
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }

  &[data-on="true"] > div {
    transform: translateY(-0.6em);
    box-shadow:
      0 0 0 0.35em #d65450,
      0 1.2em 2.2em rgba(90, 50, 40, 0.28);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  i {
    position: absolute;
    top: 0.7em;
    right: 0.7em;
    display: grid;
    place-items: center;
    width: 1.9em;
    height: 1.9em;
    border-radius: 50%;
    background: #d65450;
    color: #fff;
    font-size: 1.6em;
    font-style: normal;
    font-weight: 700;
    transform: scale(0);
    transition: transform 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
  }

  &[data-on="true"] i {
    transform: scale(1);
  }
`;

const Result = styled.div`
  position: absolute;
  inset: 0;
  color: #4a332c;
  background: rgba(50, 25, 25, 0.42);
  opacity: 0;
  transition: opacity 0.35s ease;

  > div {
    position: absolute;
    top: 3.4em;
    left: 14em;
    width: 52em;
    height: 60em;
    padding: 3em 3.6em;
    border-radius: 2.4em;
    background: #fdf8f0;
    text-align: center;
    transform: translateY(6em) scale(0.96);
    transition: transform 0.55s cubic-bezier(0.2, 1.2, 0.4, 1);
  }

  > div > small {
    font-size: 1.2em;
    font-weight: 700;
    letter-spacing: 0.18em;
    color: #8a746b;
  }

  h3,
  b {
    font-family: "Instrument Serif", Georgia, serif;
    font-weight: 400;
  }

  h3 {
    margin: 0.12em 0 0.35em;
    line-height: 1.05;
    font-size: 5.4em;
    font-variant-numeric: tabular-nums;
  }

  li {
    display: flex;
    align-items: center;
    gap: 1.6em;
    height: 8.9em;
    border-top: 0.12em solid rgba(120, 80, 50, 0.14);
    text-align: left;
    opacity: 0;
    transform: translateY(1.6em);
    transition:
      opacity 0.4s ease,
      transform 0.4s ease;
  }

  li > span:first-child {
    display: grid;
    place-items: center;
    width: 5.4em;
    height: 5.4em;
    border-radius: 1.2em;
    background: #f3e8da;
  }

  li svg {
    width: 2.8em;
    height: 2.8em;
  }

  li small {
    display: block;
    font-size: 1.2em;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #8a746b;
  }

  li b {
    font-size: 3.1em;
    line-height: 1.1;
  }

  &[data-on="true"],
  &[data-on="true"] li {
    opacity: 1;
  }

  &[data-on="true"] > div,
  &[data-on="true"] li {
    transform: none;
  }

  ${[0, 1, 2, 3].map((i) => `&[data-on="true"] li:nth-child(${i + 1}) { transition-delay: ${0.35 + i * 0.22}s; }`).join("\n")}
`;

const End = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50em;
  color: #fff;
  text-align: center;

  h3 {
    line-height: 1.05;
  }

  img {
    width: 9em;
    height: 9em;
    padding: 1.2em;
    border-radius: 2.4em;
    background: #fff;
  }

  h3 {
    margin-top: 0.4em;
    font-size: 5.8em;
  }
`;

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const icons = {
  book: "M12 7v14M3 18V4h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v14h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  language: "M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6",
  workout: "M6.5 6.5l11 11M3 10l7-7M14 21l7-7M2 13l3 3M19 8l3 3M5 5L3 3M21 21l-2-2",
  plane:
    "M17.8 19.2L16 11l3.5-3.5c1.5-1.5 2-3.5 1.5-4.5-1-.5-3 0-4.5 1.5L13 8 4.8 6.2l-1.3 1.3L10 11l-3 3H4l-1 1 4 2 2 4 1-1v-3l3-3 3.5 6.5z",
  chart: "M4 4v16h16M9 16v-4M14 16V8M19 16v-6",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" {...line}>
    <path d={icons[name]} />
  </svg>
);

const posterSrc = (name) => asset(`/Trailers/posters/${name}.webp`);

export default function SpentHoursTrailer({ controls, active }) {
  const trailer = useTrailer(steps, STILL, active);
  const { view, picked } = trailer.step;
  const minutes = picked.reduce((sum, i) => sum + titles[i].minutes, BEFORE.minutes);
  const hours = Math.round(minutes / 60);
  const shown = useCount(hours);
  const inApp = view === "app" || view === "result";
  const mark = asset("/Image/Logos/spenthours-mark.svg");
  const sky = "linear-gradient(170deg, #b9a7ef, #dba9dc 55%, #f3a9bd)";

  // The same rules as in the real app: 10 hours for a book or a flight, 1 hour for a workout
  const rows = [
    ["book", "BOOKS READ", Math.floor(hours / 10)],
    ["language", "ENGLISH LEVEL", "A1, confident first steps"],
    ["workout", "WORKOUTS", hours],
    ["plane", "LONG-HAUL FLIGHTS", Math.floor(hours / 10)],
  ];

  return (
    <Stage
      trailer={trailer}
      controls={controls}
      url="spenthours.lovable.app"
      background="linear-gradient(140deg, #6d4bb8, #a65fb5 55%, #e0819c)"
      label="SpentHours trailer: you mark the titles you watched, the hours add up, and the app shows them as books, language skills, workouts and flights."
    >
      <View data-on={view === "home"} $background={sky}>
        <Home>
          <Logo>
            <img src={mark} alt="" />
            <em>SpentHours</em>
          </Logo>
          <h3>
            See the true cost
            <br />
            of your screen time
          </h3>
          <p>Mark watched titles in one click.</p>
          <span>Start analyzing →</span>
        </Home>
      </View>

      <View data-on={inApp} $background="linear-gradient(120deg, #ffeadb, #fbf5e6 45%, #e4f3ec)">
        <Top>
          <Logo>
            <img src={mark} alt="" />
            <em>SpentHours</em>
          </Logo>
          <div>
            <Pill $color="#aeeace">
              WATCHED <b>{BEFORE.titles + picked.length}</b>
            </Pill>
            <Pill $color="#a9e0f5">
              SPENT <b style={{ minWidth: "2em" }}>{Math.round(shown)}h</b>
            </Pill>
            <Pill $color="#d6c9fa">
              DAYS <b>{(shown / 24).toFixed(1)}</b>
            </Pill>
            <Pill $color="#fbe58f">
              <svg width="1.3em" height="1.3em" viewBox="0 0 24 24" {...line}>
                <path d={icons.chart} />
              </svg>
              ANALYTICS
            </Pill>
          </div>
        </Top>
        <h3 style={{ marginTop: ".65em", fontSize: "4.2em", textAlign: "center" }}>Pick the titles you’ve watched</h3>
        <p style={{ marginTop: ".4em", fontSize: "1.6em", textAlign: "center", color: "#8a746b" }}>
          …and see exactly how many hours of your life they took.
        </p>
        <Shelf>
          {titles.map((title, i) => (
            <Poster key={title.name} data-on={picked.includes(i)}>
              <div>
                <img src={posterSrc(title.poster)} alt="" />
                <i>✓</i>
              </div>
              <strong>{title.name}</strong>
              <small>{title.info}</small>
            </Poster>
          ))}
          {more.map((name) => (
            <Poster key={name}>
              <div>
                <img src={posterSrc(name)} alt="" />
              </div>
            </Poster>
          ))}
        </Shelf>
      </View>

      <ResultCard on={view === "result"} hours={Math.round(shown)} rows={rows} />

      <View data-on={view === "end"} $background={sky}>
        <End>
          <img src={mark} alt="" />
          <h3>
            Time is the one currency
            <br />
            with no change back
          </h3>
        </End>
      </View>
    </Stage>
  );
}

function ResultCard({ on, hours, rows }) {
  return (
    <Result data-on={on}>
      <div>
        <small>YOUR TIME, TRANSLATED</small>
        <h3>{hours} hours</h3>
        <ul>
          {rows.map(([icon, name, value]) => (
            <li key={name}>
              <span>
                <Icon name={icon} />
              </span>
              <span>
                <small>{name}</small>
                <b>{value}</b>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Result>
  );
}
