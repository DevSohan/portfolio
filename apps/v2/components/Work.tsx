import type { SectionContent } from "../data/content";
import { WorkItem } from "./WorkItem";
import { Heading, Paragraph } from "@portfolio/sketch-components";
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
      <div className="work-list">
        {work.map((job) => (
          <WorkItem key={`${job.name}-${job.role}`} job={job} />
        ))}
      </div>
    </section>
  );
}
