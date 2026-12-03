import { SketchSymbol } from "@portfolio/sketch-components";

export function Ticker({ items }: { items: string[] }) {
  return (
    <div className="ticker">
      <div
        className="ticker-viewport"
        role="region"
        aria-label="Areas of expertise"
        tabIndex={0}
      >
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div
              className="ticker-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {items.map((item, index) => (
                <div className="ticker-item" key={`${item}-${index}`}>
                  {item}
                  <span className="ticker-separator" aria-hidden="true">
                    <SketchSymbol kind="star" />
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
