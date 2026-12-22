import styled from "styled-components";
import "@fontsource/young-serif/latin-400.css";
import meData from "../data/aboutMe.json";
import skillsData from "../data/skillsData.json";
import { asset } from "../assets/asset";
import PageIntro from "../Components/PageIntro";
import TagList from "../Components/TagList";
import Marked from "../Components/Marked";

const Column = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

// The team photo in the middle is horizontal, so everyone fits in it
const Photos = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 860px;
  margin: 0 auto 64px;

  img {
    width: 29%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    border-radius: 18px;
  }

  img:first-child {
    transform: rotate(-7deg);
    margin-right: -5%;
  }

  img:nth-child(2) {
    z-index: 1;
    width: 52%;
    aspect-ratio: 3 / 2;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.18);
  }

  img:last-child {
    transform: rotate(7deg);
    margin-left: -5%;
  }

  @media (max-width: 600px) {
    img {
      border-radius: 12px;
    }
  }
`;

// The two paper cards: notes on the left, facts on the right
const Desk = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 290px;
  gap: 18px;
  align-items: start;
  padding: 18px;
  border-radius: 24px;
  border: 1px solid var(--line);
  background: var(--soft);

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 600px) {
    gap: 10px;
    padding: 10px;
  }
`;

const Paper = styled.section`
  padding: 36px 38px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);

  h2 {
    font-family: "Young Serif", Georgia, serif;
    font-size: 23px;
    font-weight: 400;
    line-height: 1.25;
  }

  @media (max-width: 600px) {
    padding: 24px 20px;
  }
`;

const Note = styled.div`
  & + & {
    margin-top: 30px;
    padding-top: 30px;
    border-top: 1px solid var(--line);
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 14px;
    padding-left: 18px;
    font-size: 16.5px;
    line-height: 1.75;
  }

  /* the colours of my outfit: pink scarf, blue hoodie */
  li::marker {
    color: var(--pink);
    font-size: 1.25em;
  }

  li:nth-child(even)::marker {
    color: var(--blue);
  }
`;

const Facts = styled.dl`
  margin-top: 16px;

  div {
    padding: 10px 0;
    border-top: 1px solid var(--line);
  }

  dt {
    font-size: 14px;
    color: var(--muted);
  }

  dd {
    margin: 0;
    font-size: 15.5px;
    font-weight: 500;
  }
`;

const H2 = styled.h2`
  margin: 64px 0 20px;
  font-family: "Young Serif", Georgia, serif;
  font-size: 28px;
  font-weight: 400;
`;

const SkillRow = styled.div`
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 16px;
  padding: 20px 0;
  border-top: 1px solid var(--line);

  h3 {
    font-size: 16px;
    font-weight: 600;
    line-height: 40px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 6px;
  }
`;

const Step = styled.div`
  padding-top: 8px;

  strong {
    font-weight: 600;
  }

  a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  p {
    margin-top: 4px;
    max-width: 620px;
    color: var(--muted);
  }

  ul {
    margin-top: 10px;
    padding-left: 20px;
  }

  li + li {
    margin-top: 4px;
  }
`;

function Steps({ steps }) {
  return steps.map((step) => (
    <SkillRow key={step.title}>
      <h3>{step.year}</h3>
      <Step>
        <strong>{step.link ? <a href={step.link}>{step.title}</a> : step.title}</strong>
        <p>{step.text}</p>
        {step.points && (
          <ul>
            {step.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </Step>
    </SkillRow>
  ));
}

export default function AboutPage() {
  return (
    <Column>
      <PageIntro title={`👋🏻 Hi there, I’m ${meData.name}`}>{meData.proffession}</PageIntro>
      <Photos>
        {meData.img.map((img) => (
          <img key={img.id} src={asset(img.src)} alt={img.alt} />
        ))}
      </Photos>

      <Desk>
        <Paper>
          {meData.notes.map((note) => (
            <Note key={note.title}>
              <h2>{note.title}</h2>
              <ul>
                {note.points.map((point) => (
                  <li key={point}>
                    <Marked text={point} />
                  </li>
                ))}
              </ul>
            </Note>
          ))}
        </Paper>
        <Paper style={{ padding: "26px 24px 14px" }}>
          <h2>In short</h2>
          <Facts>
            {meData.facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Facts>
        </Paper>
      </Desk>

      <H2>Experience</H2>
      <Steps steps={meData.experience} />

      <H2>Education</H2>
      <Steps steps={meData.education} />

      <H2>Skills</H2>
      {skillsData.skills.map((group) => (
        <SkillRow key={group.title}>
          <h3>{group.title}</h3>
          <TagList tags={group.tags} />
        </SkillRow>
      ))}
    </Column>
  );
}
