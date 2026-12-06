import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { InfinityMark } from "./infinity-mark";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/** "D∞t" wordmark, rebuilt from the raster logo so it follows the theme. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cx("inline-flex items-center text-2xl font-medium tracking-tight text-accent", className)}
      role="img"
      aria-label="Doot"
    >
      <span aria-hidden>D</span>
      <InfinityMark className="mx-[0.04em] h-[0.62em] w-auto translate-y-[0.06em]" strokeWidth={11} />
      <span aria-hidden>t</span>
    </span>
  );
}

export function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cx("size-6", className)}
    >
      <path d={d} />
    </svg>
  );
}

const button = {
  base: "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60",
  primary: "bg-accent text-accent-fg hover:brightness-110 active:brightness-95",
  ghost: "border border-border text-fg hover:border-accent hover:text-accent-strong",
};

export const buttonClass = (variant: "primary" | "ghost" = "primary") => cx(button.base, button[variant]);

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: "primary" | "ghost" }) {
  return <Link className={cx(buttonClass(variant), className)} {...props} />;
}

export function Section({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={cx("mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-xs font-medium tracking-[0.2em] text-accent-strong uppercase">{children}</p>;
}

export function SectionTitle({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg text-pretty text-muted">{lead}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <InfinityMark className="pointer-events-none absolute -top-10 -right-24 w-[34rem] text-accent opacity-10" />
      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-medium tracking-tight text-balance sm:text-5xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-pretty text-muted">{lead}</p>}
      </div>
    </header>
  );
}

/** Long-form text (legal pages). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 [&_a]:text-accent-strong [&_a]:underline [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-medium [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-muted [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-muted">
      {children}
    </div>
  );
}
