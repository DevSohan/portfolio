import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";
import { Button as BaseButton } from "@portfolio/base-components";

const cx = (...values: (string | undefined | false)[]) =>
  values.filter(Boolean).join(" ");

type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};
export function Heading({ level = 1, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as ElementType;
  return (
    <Tag
      className={cx("sketch-heading", `sketch-heading--${level}`, className)}
      {...props}
    />
  );
}
export function Paragraph({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return <p className={cx("sketch-paragraph", className)} {...props} />;
}
export function Button({
  className,
  variant = "primary",
  ...props
}: ComponentPropsWithoutRef<typeof BaseButton> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <BaseButton
      className={(state) =>
        cx(
          "sketch-button",
          `sketch-button--${variant}`,
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}
export const Input = forwardRef<
  HTMLInputElement,
  ComponentPropsWithoutRef<"input">
>(function Input({ className, ...props }, ref) {
  return (
    <input ref={ref} className={cx("sketch-input", className)} {...props} />
  );
});
export const Textarea = forwardRef<
  HTMLTextAreaElement,
  ComponentPropsWithoutRef<"textarea">
>(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cx("sketch-input", "sketch-textarea", className)}
      {...props}
    />
  );
});
export function Label({
  className,
  ...props
}: ComponentPropsWithoutRef<"label">) {
  return <label className={cx("sketch-label", className)} {...props} />;
}
export function Link({ className, ...props }: ComponentPropsWithoutRef<"a">) {
  return <a className={cx("sketch-link", className)} {...props} />;
}
export function Card({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"div"> & { children?: ReactNode }) {
  return (
    <div className={cx("sketch-card", className)} {...props}>
      {children}
    </div>
  );
}

/** A decorative pen-and-paper illustration for creative portfolio pages. */
export function SketchDesk({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M33 337 Q155 330 260 334 T492 331 M41 342 Q230 339 481 338" />
        <path
          d="M127 96 Q128 86 139 87 L363 92 Q374 93 373 104 L365 263 Q364 270 355 271 L137 266 Q127 265 127 255 Z"
          fill="#fffefb"
        />
        <path
          d="M132 100 L368 99 M134 104 L133 252 Q134 260 143 260 L356 265 M143 94 L359 98"
          opacity=".55"
        />
        <path d="M139 271 L103 303 Q99 310 111 312 L376 317 Q388 317 382 309 L356 273 M108 307 Q240 313 379 312 M180 294 L315 297 M220 301 L279 302" />
        <path
          d="M165 131 l19 -12 23 14 M176 145 l-12 11 15 11 M224 125 l48 2 M224 136 l77 2 M224 147 l61 2 M193 185 q30 -31 60 -3 t67 0 M194 195 q30 -31 60 -3 t67 0"
          opacity=".75"
        />
        <path d="M64 334 L66 263 Q66 255 74 255 L110 258 L108 330 M69 263 L104 265 M72 272 L101 274 M74 281 L99 283" />
        <path d="M76 254 Q63 234 76 215 Q88 232 84 253 M87 255 Q92 226 109 219 Q107 241 93 257 M73 250 Q56 244 52 231 Q68 230 77 247" />
        <path
          d="M412 258 Q414 246 425 247 L456 249 L453 297 Q449 309 433 308 Q418 307 415 297 Z M455 259 Q478 254 474 275 Q473 287 455 287 M419 293 Q434 298 452 295"
          fill="#fffefb"
        />
        <path
          d="M428 237 Q418 228 428 218 M443 238 Q453 227 444 215"
          opacity=".65"
        />
        <path d="M399 103 l5 -18 M410 110 l16 -12 M415 119 l19 -2 M88 147 l-17 -6 M92 137 l-10 -15 M85 157 l-19 2" />
        <path d="M410 160 q5 -11 10 0 q8 -8 12 0 q2 8 -11 18 q-14 -10 -11 -18 Z M91 192 l4 7 8 2 -7 4 -2 8 -4 -8 -8 -3 8 -3 Z" />
        <path
          d="M194 64 q19 -15 43 -9 M190 57 q24 -15 50 -7 M253 54 l3 -12 M264 58 l9 -9"
          opacity=".65"
        />
      </g>
    </svg>
  );
}

/** Decorative line-drawn symbols that render consistently across platforms. */
export function SketchSymbol({
  kind,
  className,
}: {
  kind: "star" | "arrow";
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      style={{
        display: "inline-block",
        width: "1em",
        height: "1em",
        verticalAlign: "-0.12em",
        flexShrink: 0,
      }}
    >
      {kind === "star" ? (
        <path
          d="M16 3.5 L16 28.5 M3.5 16 L28.5 16 M7 7 L25 25 M25 7 L7 25"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M5 6 Q12 12 25 25 M14 25 L25 25 L25 14"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
