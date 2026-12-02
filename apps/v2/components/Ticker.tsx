import { Fragment } from "react";
export function Ticker({ items }: { items: string[] }) {
  return (
    <div className="ticker">
      <div>
        {items.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            {index > 0 && <span aria-hidden="true">✳</span>}
            {item}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
