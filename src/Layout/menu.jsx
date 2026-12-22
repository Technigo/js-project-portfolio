import eventsData from "../data/eventsData.json";
import goalsData from "../data/goalsData.json";

const icon = (children) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

// Events and Goals show up in the menu by themselves once their JSON files have content
export const menu = [
  {
    id: "projects",
    label: "Projects",
    color: "#24292f",
    icon: icon(
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M4 10h16" />
      </>,
    ),
  },
  { id: "hackathons", label: "Hackathons", color: "#8a4dff", icon: icon(<path d="M13 3 5 14h6l-1 7 8-11h-6z" />) },
  {
    id: "certificates",
    label: "Certificates",
    color: "#d6336c",
    icon: icon(
      <>
        <circle cx="12" cy="9" r="5" />
        <path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7" />
      </>,
    ),
  },
  {
    id: "about",
    label: "About Me",
    color: "#0a7cff",
    icon: icon(
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20c1-4 4-5 7-5s6 1 7 5" />
      </>,
    ),
  },
  {
    id: "events",
    label: "Volunteering",
    color: "#e07800",
    hidden: eventsData.events.length === 0,
    icon: icon(
      <>
        <rect x="4" y="5" width="16" height="15" rx="3" />
        <path d="M8 3v4M16 3v4M4 11h16" />
      </>,
    ),
  },
  {
    id: "goals",
    label: "My Goals",
    color: "#16933a",
    hidden: goalsData.goals.length === 0,
    icon: icon(<path d="M6 21V4h11l-2 4 2 4H6" />),
  },
].filter((item) => !item.hidden);
