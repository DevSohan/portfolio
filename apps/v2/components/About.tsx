import { Heading, Paragraph, SketchSymbol } from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function About({ data }: { data: typeof content.about }) {
  return (
    <section id="about" className="about shell">
      <div className="about-doodle" aria-hidden="true">
        <div className="doodle-sun">
          <SketchSymbol kind="star" />
        </div>
        <div className="doodle-card">
          <span>{data.locationLabel}</span>
          <strong>{data.location}</strong>
          <span>{data.country}</span>
        </div>
        <div className="doodle-caption">{data.caption}</div>
      </div>
      <div className="about-copy">
        <div className="section-kicker">{data.kicker}</div>
        <Heading level={2} className="section-title">
          {data.title}
          <br />
          <em>{data.emphasis}</em>
        </Heading>
        {data.paragraphs.map((paragraph) => (
          <Paragraph key={paragraph}>{paragraph}</Paragraph>
        ))}
        <div className="skill-list">
          {data.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="education-note">
          <span aria-hidden="true">✎</span> &nbsp; {data.educationNote}
        </div>
      </div>
    </section>
  );
}
