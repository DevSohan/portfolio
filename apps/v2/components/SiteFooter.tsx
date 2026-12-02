import { Link } from "@portfolio/sketch-components";
import type { content } from "../data/content";
export function SiteFooter({ data }: { data: typeof content.footer }) {
  return (
    <footer className="shell footer">
      <div>
        <strong>{data.name}</strong>
        <span>{data.description}</span>
      </div>
      <div className="footer-links">
        {data.links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
      <a href={data.back.href} className="back-top">
        {data.back.label}
      </a>
    </footer>
  );
}
