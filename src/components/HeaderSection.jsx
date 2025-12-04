import styled from "styled-components";
import profile from "../assets/profile.jpg";
import linkedinIcon from "../assets/LinkedIn.svg";
import githubIcon from "../assets/GitHub.svg";


const Section = styled.section`
  display: grid;
  gap: 2rem;
  margin-bottom: 4rem;

  /* Mobile: one column */
  grid-template-columns: 1fr;

  /* Desktop: two columns */
  @media (min-width: 900px) {
    grid-template-columns: 1.2fr 0.8fr;
    align-items: center;
  }

  @media (max-width: 600px) {
    text-align: center;
  }
`;

const Title = styled.h1`
  font-size: 2.2rem;
  margin: 0.5rem 0 1rem;

  @media (max-width: 600px) {
    font-size: 2rem;
  }
`;

const Intro = styled.p`
  max-width: 34rem;
  line-height: 1.6;

  @media (max-width: 600px) {
    margin: 0 auto;
  }
`;

const ImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const Avatar = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 8px solid #f97316;
  object-fit: cover;

  @media (max-width: 600px) {
    width: 160px;
    height: 160px;
  }
`;

const IconRow = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1.5rem;
  
  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const IconLink = styled.a`
  display: flex;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  justify-content: center;
  align-items: center;
  background-color: #f97316; /* same orange as ring */
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #ea580c; /* darker orange hover */
  }
`;

const Icon = styled.img`
  width: 22px;
  height: 22px;
  filter: brightness(0) invert(1); /* makes icon white */
`;

const NavLinks = styled.nav`
  margin-top: 1.5rem;
  display: flex;
  gap: 1.5rem;
  font-size: 0.9rem;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const NavLink = styled.a`
  text-decoration: none;
  color: #0f172a;
  position: relative;

  &:after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -0.2rem;
    width: 0;
    height: 2px;
    background-color: #f97316;
    transition: width 0.2s ease;
  }

  &:hover:after {
    width: 100%;
  }
`;

function HeaderSection() {
  return (
    <Section>
      <div>
        <Title>Frontend Developer</Title>
        <Intro>
          Hi! I’m Arta — junior frontend developer with a background in recruitment
          and HR. My focus is on React, JS, UI development, responsive design, and accessible interfaces. I am experienced with real projects, teamwork, and modern tooling.
        </Intro>

    <IconRow>
    <IconLink
        href="https://www.linkedin.com/in/arta-kjato"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        >
         <Icon src={linkedinIcon} alt="" />
         </IconLink>

        <IconLink
        href="https://github.com/artakjato"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        >
        <Icon src={githubIcon} alt="" />
    </IconLink>
    </IconRow>

    <NavLinks>
      <NavLink href="#skills">Skills</NavLink>
      <NavLink href="#projects">Projects</NavLink>
      <NavLink href="#journey">My journey</NavLink>
      <NavLink href="#contact">Contact</NavLink>
    </NavLinks>

      </div>

      <ImageWrapper>
        <Avatar src={profile} alt="Portrait of Arta Kjato" />
      </ImageWrapper>
    </Section>
  );
}

export default HeaderSection;
