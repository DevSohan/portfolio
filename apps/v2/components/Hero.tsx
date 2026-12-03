import {
  Heading,
  Paragraph,
  Link,
  SketchDesk,
  SketchSymbol,
} from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function Hero({ data }: { data: typeof content.hero }) {
  return (
    <section className="hero shell">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="asterisk" aria-hidden="true">
            <SketchSymbol kind="star" />
          </span>{" "}
          {data.eyebrow} <span className="eyebrow-line" /> {data.location}
        </div>
        <Heading className="hero-title">
          {data.title}
          <br />
          &amp; <span>{data.accent}</span>
          <span className="period">.</span>
        </Heading>
        <Paragraph className="hero-description">{data.description}</Paragraph>
        <div className="hero-actions">
          <Link className="ink-button" href={data.primary.href}>
            {data.primary.label}
          </Link>
          <a className="text-link" href={data.secondary.href}>
            {data.secondary.label}
          </a>
        </div>
        <div className="hero-note">
          <span aria-hidden="true">✎</span> {data.note}
        </div>
      </div>
      <div className="hero-art">
        <div className="art-label" aria-hidden="true">
          {data.artLabel}{" "}
          <span>
            <SketchSymbol kind="arrow" />
          </span>
        </div>
        <SketchDesk className="desk-sketch" />
        <div className="art-caption" aria-hidden="true">
          {data.artCaption}
        </div>
      </div>
    </section>
  );
}
