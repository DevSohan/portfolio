import {
  Heading,
  Paragraph,
  Card,
  SketchSymbol,
} from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function Focus({ data }: { data: typeof content.focus }) {
  return (
    <section className="focus-section shell" aria-label={data.label}>
      <div className="section-kicker">{data.kicker}</div>
      <Heading level={2} className="section-title">
        {data.title} <em>{data.emphasis}</em>
      </Heading>
      <div className="focus-grid">
        {data.items.map((item) => (
          <Card className="focus-card" key={item.title}>
            <span aria-hidden="true">
              {item.icon === "✳" ? <SketchSymbol kind="star" /> : item.icon}
            </span>
            <Heading level={3}>{item.title}</Heading>
            <Paragraph>{item.description}</Paragraph>
          </Card>
        ))}
      </div>
    </section>
  );
}
