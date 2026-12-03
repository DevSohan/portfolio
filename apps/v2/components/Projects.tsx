import type { SectionContent } from "../data/content";
import { ProjectItem } from "./ProjectItem";
import {
  Heading,
  Paragraph,
  SketchCarousel,
} from "@portfolio/sketch-components";
import type { Project } from "../data/types";

export function Projects({
  projects,
  data,
}: {
  projects: Project[];
  data: SectionContent;
}) {
  return (
    <section id="projects" className="projects-section">
      <div className="shell">
        <div className="section-intro">
          <div>
            <div className="section-kicker">{data.kicker}</div>
            <Heading level={2} className="section-title">
              {data.title} <em>{data.emphasis}</em>
            </Heading>
          </div>
          <Paragraph>{data.description}</Paragraph>
        </div>
        <p className="swipe-hint" aria-hidden="true">
          Swipe to explore →
        </p>
        <SketchCarousel
          className="project-grid mobile-slider"
          label="Projects"
          labels={projects.map((project) => project.name)}
        >
          {projects.map((project, i) => (
            <ProjectItem key={project.name} project={project} index={i} />
          ))}
        </SketchCarousel>
      </div>
    </section>
  );
}
