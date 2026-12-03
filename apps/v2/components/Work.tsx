import type { SectionContent } from "../data/content";
import { WorkItem } from "./WorkItem";
import {
  Heading,
  Paragraph,
  SketchCarousel,
} from "@portfolio/sketch-components";
import type { WorkEntry } from "../data/types";

export function Work({
  work,
  data,
}: {
  work: WorkEntry[];
  data: SectionContent;
}) {
  return (
    <section id="work" className="section shell">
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
        className="work-list mobile-slider"
        label="Professional experience"
        labels={work.map((job) => `${job.role} at ${job.name}`)}
      >
        {work.map((job) => (
          <WorkItem key={`${job.name}-${job.role}`} job={job} />
        ))}
      </SketchCarousel>
    </section>
  );
}
