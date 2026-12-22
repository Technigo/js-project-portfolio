import styled from "styled-components";
import goalsData from "../data/goalsData.json";
import PageIntro from "../Components/PageIntro";

const List = styled.ul`
  max-width: 700px;
  margin: 0 auto;
  list-style: none;

  li {
    padding: 24px 0;
    border-top: 1px solid var(--line);
  }

  h2 {
    font-size: 19px;
    font-weight: 600;
  }

  p {
    color: var(--muted);
  }
`;

// goalsData.json: { "intro": "...", "goals": [{ "title": "...", "text": "..." }] }
export default function GoalsPage() {
  return (
    <>
      <PageIntro title="My Goals">{goalsData.intro}</PageIntro>
      <List>
        {goalsData.goals.map((goal) => (
          <li key={goal.title}>
            <h2>{goal.title}</h2>
            <p>{goal.text}</p>
          </li>
        ))}
      </List>
    </>
  );
}
