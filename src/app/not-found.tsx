import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Replaces Next's default 404, which follows the OS colour scheme and shows white text on our
// light background in dark mode. Renders inside the root layout, so the navbar and footer stay.
export default function NotFound() {
  return (
    <MaxWidthWrapper className="flex flex-1 flex-col items-center justify-center py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary">
        <SearchX className="h-8 w-8" />
      </span>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
        404
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-base")}
        >
          Back to home
        </Link>
        <Link
          href="/configure/upload"
          className={cn(
            buttonVariants({ size: "lg", variant: "ghost" }),
            "h-12 px-6 text-base"
          )}
        >
          Create your case <ArrowRight className="ml-1.5 h-4 w-4" />
        </Link>
      </div>
    </MaxWidthWrapper>
  );
}
