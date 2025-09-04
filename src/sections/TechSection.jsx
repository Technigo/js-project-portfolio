
import Heading from "../typography/Heading"
import { StyledSection } from "./StyledSection"
import { Paragraph } from "../typography/Paragraphs"
import { darkTheme } from "../theme"
import { TextContentStyle } from "./About"

const TechSection = () => {
  return (
    <StyledSection theme={darkTheme}>
      <Heading title="Tech" />
      <TextContentStyle>
        <Paragraph
          align="center"
          children="HTML, CSS, Flexbox, JavaScript ES6, Typescript, React, React Hooks, React Router, Tailwind CSS, Styled Components, Zustand, JSX, Node.js, Mongo DB, Express.js, Java, Python, Web Accessibility, APIs, mob-programming, pair-programming, GitHub." />
      </TextContentStyle>
    </StyledSection>
  )
}

export default TechSection