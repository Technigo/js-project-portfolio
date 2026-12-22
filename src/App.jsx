import { useEffect, useRef } from "react";
import styled from "styled-components";
import { GlobalStyles } from "./styles/GlobalStyles";
import { useRoute } from "./useRoute";
import { menu } from "./Layout/menu";
import Header from "./Layout/Header";
import Sidebar from "./Layout/Sidebar";
import Contacts from "./Layout/Contacts";
import CollectionPage from "./Pages/CollectionPage";
import DetailPage from "./Pages/DetailPage";
import AboutPage from "./Pages/AboutPage";
import GoalsPage from "./Pages/GoalsPage";
import projectsData from "./data/projectsData.json";
import hackathonsData from "./data/hackathonsData.json";
import certificatesData from "./data/certificatesData.json";
import eventsData from "./data/eventsData.json";

const Shell = styled.div`
  display: grid;
  grid-template-columns: 310px minmax(0, 1fr);

  @media (max-width: 900px) {
    display: block;
  }
`;

const Main = styled.main`
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 52px 50px 96px;

  @media (max-width: 900px) {
    padding: 36px 16px 56px;
  }
`;

const MobileFooter = styled.footer`
  display: none;
  padding: 28px 16px 40px;
  border-top: 1px solid var(--line);

  @media (max-width: 900px) {
    display: block;
  }
`;

// Every collection has the same look: a card grid, and a page for each card
const collections = {
  projects: {
    title: "I design and build websites and apps",
    text: "I’m Kausar, a full-stack developer with a design background, in Stockholm. I’m looking for a job as a Full-stack Developer, Frontend Engineer or UX Engineer.",
    items: projectsData.projects,
    backLabel: "All projects",
  },
  hackathons: {
    title: "Ideas built in a team, against the clock",
    text: "More than 15 hackathons and two first places so far. These are some of the projects my teams built.",
    items: hackathonsData.hackathons,
    backLabel: "All hackathons",
  },
  certificates: {
    title: "Always learning something new",
    text: "Courses and programs I have completed.",
    items: certificatesData.certificates,
    backLabel: "All certificates",
  },
  events: {
    title: "Helping tech events run smoothly",
    text: "Conferences and hackathons in Stockholm where I volunteer. Pull a badge, or turn it over to see what I did.",
    items: eventsData.events,
    backLabel: "All volunteering",
  },
};

export default function App() {
  const [first, slug] = useRoute();
  const page = menu.some((item) => item.id === first) ? first : "projects";
  const main = useRef(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    loaded.current = true;
  }, [page, slug]);

  const collection = collections[page];
  const item = collection?.items.find((entry) => entry.slug === slug);

  let content;
  if (item) content = <DetailPage item={item} base={page} backLabel={collection.backLabel} />;
  else if (collection) content = <CollectionPage {...collection} base={page} />;
  else if (page === "about") content = <AboutPage />;
  else content = <GoalsPage />;

  return (
    <>
      <GlobalStyles />
      <Header />
      <Shell>
        <Sidebar page={page} />
        <Main ref={main} tabIndex={-1}>
          {content}
        </Main>
      </Shell>
      <MobileFooter>
        <Contacts />
      </MobileFooter>
    </>
  );
}
