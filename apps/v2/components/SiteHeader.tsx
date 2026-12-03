import { SketchSymbol } from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function SiteHeader({ data }: { data: typeof content.header }) {
  return (
    <header className="site-header shell">
      <a className="brand" href={data.homeHref} aria-label={data.homeLabel}>
        <span className="brand-mark">{data.initials}</span>
        <span>
          {data.firstName}
          <br />
          <small>{data.lastName}</small>
        </span>
      </a>
      <nav aria-label={data.navLabel}>
        {data.links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="header-contact" href={data.contact.href}>
        {data.contact.label}{" "}
        <span aria-hidden="true">
          <SketchSymbol kind="star" />
        </span>
      </a>
    </header>
  );
}
