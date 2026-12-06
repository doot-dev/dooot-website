import type { Metadata } from "next";
import { InfinityMark } from "@/components/infinity-mark";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <InfinityMark animated className="w-48 text-accent" />
      <h1 className="mt-10 text-4xl font-medium tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">This page went round the loop and never came back.</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/contact" variant="ghost">
          Contact us
        </ButtonLink>
      </div>
    </div>
  );
}
