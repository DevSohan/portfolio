import type { SectionContent } from "../data/content";
import {
  Card,
  Heading,
  Paragraph,
  SketchCarousel,
} from "@portfolio/sketch-components";
import type { SkillCategory } from "../data/types";

export function Skills({
  skills,
  data,
}: {
  skills: SkillCategory[];
  data: SectionContent;
}) {
  return (
    <section id="skills" className="skills-section shell">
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
        className="skills-grid mobile-slider"
        label="Skills"
        labels={skills.map((skill) => skill.category)}
      >
        {skills.map(({ category, items }) => (
          <Card className="skills-card" key={category}>
            <Heading level={3}>{category}</Heading>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </SketchCarousel>
    </section>
  );
}
