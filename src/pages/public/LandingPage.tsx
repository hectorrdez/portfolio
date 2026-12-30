import About from "@components/sections/About";
import AiHarness from "@components/sections/AiHarness";
import Contact from "@components/sections/Contact";
import EducationSkills from "@components/sections/EducationSkills";
import Experience from "@components/sections/Experience";
import Hero from "@components/sections/Hero";
import Projects from "@components/sections/Projects";
import Page from "@layouts/Page";
import { focusTarget } from "@utils/focusOnHashChange";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function LandingPage() {
  const { hash } = useLocation();
  // Only the hash the page was entered with (e.g. from a subpage link); later
  // in-page anchor clicks are handled natively by focusOnHashChange.
  const [entryHash] = useState(hash);

  useEffect(() => {
    const id = decodeURIComponent(entryHash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ block: "start" });
    focusTarget(target);
  }, [entryHash]);

  return (
    <Page>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <EducationSkills />
      <AiHarness />
      <Contact />
    </Page>
  );
}
