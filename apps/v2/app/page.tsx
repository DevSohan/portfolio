import { content } from "../data/content";
import work from "../data/work.json";
import projects from "../data/projects.json";
import skills from "../data/skills.json";
import { Skills } from "../components/Skills";
import { SiteHeader } from "../components/SiteHeader";
import { Hero } from "../components/Hero";
import { Ticker } from "../components/Ticker";
import { Focus } from "../components/Focus";
import { Work } from "../components/Work";
import { Projects } from "../components/Projects";
import { About } from "../components/About";
import { Research } from "../components/Research";
import { Contact } from "../components/Contact";
import { SiteFooter } from "../components/SiteFooter";

export default function Home() {
  return (
    <main id="top">
      <SiteHeader data={content.header} />
      <Hero data={content.hero} />
      <Ticker items={content.ticker} />
      <Focus data={content.focus} />
      <Work work={work} data={content.work} />
      <Projects projects={projects} data={content.projects} />
      <About data={content.about} />
      <Skills skills={skills} data={content.skills} />
      <Research data={content.research} />
      <Contact data={content.contact} />
      <SiteFooter data={content.footer} />
    </main>
  );
}
