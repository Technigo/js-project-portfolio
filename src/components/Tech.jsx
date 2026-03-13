import styled from "styled-components";

const TechSection = styled.section`
  padding: 40px 20px;
  text-align: center;
  background-color: black;

  @media (min-width: 768px) {
    padding: 56px;
  }
`;

const TechTitle = styled.h2`
  color: white;
  margin: 0 0 40px;
`;

const TagCloud = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  max-width: 720px;
  margin: 0 auto;
`;

const TechTag = styled.span`
  padding: 6px 16px;
  font-size: 13px;
  font-weight: 500;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.07);
  white-space: nowrap;
  transition: border-color 0.2s, background-color 0.2s;

  &:hover {
    border-color: rgba(255, 255, 255, 0.6);
    background-color: rgba(255, 255, 255, 0.13);
  }

  @media (min-width: 768px) {
    padding: 8px 20px;
    font-size: 14px;
  }
`;

const techs = [
  "HTML5",
  "CSS3",
  "Flexbox",
  "JavaScript ES6",
  "TypeScript",
  "JSX",
  "React",
  "React Hooks",
  "React Router",
  "Styled Components",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "Zustand",
  "Figma",
  "GitHub",
  "Web Accessibility",
  "Mob-programming",
  "Pair-programming",
];

export default function Tech() {
  return (
    <TechSection>
      <TechTitle>Tech</TechTitle>
      <TagCloud>
        {techs.map((tech) => (
          <TechTag key={tech}>{tech}</TechTag>
        ))}
      </TagCloud>
    </TechSection>
  );
}
