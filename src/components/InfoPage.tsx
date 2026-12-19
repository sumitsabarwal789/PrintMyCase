import type { ReactNode } from "react";
import MaxWidthWrapper from "./MaxWidthWrapper";
import { cn } from "@/lib/utils";

// Shared shell for the About, Contact, Terms and Privacy pages: the same eyebrow and heading
// style as the home page's section headings.
const InfoPage = ({
  eyebrow,
  title,
  intro,
  children,
  narrow = false,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  narrow?: boolean;
}) => {
  return (
    <MaxWidthWrapper className="py-16 sm:py-24">
      <header className={cn("mx-auto text-center", narrow ? "max-w-3xl" : "max-w-2xl")}>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-5 text-lg text-muted-foreground">{intro}</p>
        ) : null}
      </header>
      <div className={cn("mx-auto mt-14", narrow ? "max-w-3xl" : "max-w-5xl")}>
        {children}
      </div>
    </MaxWidthWrapper>
  );
};

// One numbered section of a legal page. `id` makes it linkable, e.g. /privacy#cookies.
export const LegalSection = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-24 border-t border-border py-8 first:border-t-0 first:pt-0">
    <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
    <div className="mt-3 space-y-3 text-base leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground [&_ul]:space-y-1.5">
      {children}
    </div>
  </section>
);

export const LastUpdated = ({ date }: { date: string }) => (
  <p className="mb-8 rounded-xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
    Last updated: <span className="font-medium text-foreground">{date}</span>
  </p>
);

export default InfoPage;
