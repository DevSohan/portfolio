import { Heading, Paragraph, Link, Card } from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function Research({ data }: { data: typeof content.research }) {
  return (
    <section id="research" className="research-section shell">
      <div className="section-intro">
        <div>
          <div className="section-kicker">{data.kicker}</div>
          <Heading level={2} className="section-title">
            {data.title} <em>{data.emphasis}</em>
          </Heading>
        </div>
        <Paragraph>{data.description}</Paragraph>
      </div>
      <div className="research-grid">
        <div className="research-papers">
          {data.papers.map((paper) => (
            <Card className="research-card" key={paper.title}>
              <div className="section-kicker">{paper.kicker}</div>
              <Heading level={3}>{paper.title}</Heading>
              <Paragraph>{paper.details}</Paragraph>
              {paper.link && (
                <Link href={paper.link.href}>{paper.link.label}</Link>
              )}
            </Card>
          ))}
        </div>
        <div className="education-list">
          {data.education.map((education) => (
            <div key={education.degree}>
              <span>{education.date}</span>
              <h3>{education.degree}</h3>
              <p>{education.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
