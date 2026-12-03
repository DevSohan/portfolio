import {
  Heading,
  Paragraph,
  Link,
  SketchSymbol,
} from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function Contact({ data }: { data: typeof content.contact }) {
  return (
    <section className="contact-section">
      <div className="shell contact-inner">
        <div>
          <div className="section-kicker">{data.kicker}</div>
          <Heading level={2}>
            {data.title} <em>{data.emphasis}</em>
          </Heading>
          <Paragraph>{data.description}</Paragraph>
          <Link className="ink-button light-button" href={data.link.href}>
            {data.link.label}{" "}
            <span aria-hidden="true">
              <SketchSymbol kind="star" />
            </span>
          </Link>
        </div>
        <div className="contact-doodle" aria-hidden="true">
          <SketchSymbol kind="star" />
          <span>{data.caption}</span>
        </div>
      </div>
    </section>
  );
}
