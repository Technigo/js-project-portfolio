import React, { useState } from "react";

import { FeaturedProjects } from "./sections/FeaturedProjects";
import { HiThere } from "./sections/HiThere";
import { LetsTalk } from "./sections/LetsTalk";
import { MyWords } from "./sections/MyWords";
import { Skills } from "./sections/Skills";
import { Tech } from "./sections/Tech";
import { GlobalStyle } from "./GlobalStyle";
import { Pick } from "./sections/Pick";
import { CadTech } from "./sections/CadTech";
import { CadProjects } from "./sections/CadProjects";
import { CadSkills } from "./sections/CadSkills";

const [portfolio, setPortfolio] = useState("web")

export const App = () => {
  return (
    <>
      <GlobalStyle />
      <HiThere data-aos="fade-up" />
      <Pick portfolio={portfolio}
      setPortfolio={setPortfolio}
      />

      {portfolio === "web" ? (
      <>
      <Tech data-aos="fade-up" />
      <FeaturedProjects data-aos="fade-up" />
      <Skills data-aos="fade-up" />
      <MyWords data-aos="fade-up" />
      </>
      ) : (
      <>
      <CadTech data-aos="fade-up" />
      <CadProjects data-aos="fade-up" />
      <CadSkills data-aos="fade-up" />
      <MyWords data-aos="fade-up" />
      </>
      )}

      <LetsTalk data-aos="fade-up" />
    </>
  );
};

//App is our main hub for all section and components. the "sandwich"

//add tests
//add accessibility and aria-labels
