"use client";

import { cn } from "@/lib/utils";
import { Check, ImagePlus, Palette, ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";

// Same icons as the how-it-works steps on the home page.
const STEPS = [
  {
    name: "Step 1: Add image",
    description: "Choose an image for your case",
    url: "/upload",
    icon: ImagePlus,
  },
  {
    name: "Step 2: Customize design",
    description: "Make the case yours",
    url: "/design",
    icon: Palette,
  },
  {
    name: "Step 3: Summary",
    description: "Review your final design",
    url: "/preview",
    icon: ShoppingBag,
  },
];

const Steps = () => {
  const pathname = usePathname();

  return (
    <ol className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:flex">
      {STEPS.map((step, i) => {
        const isCurrent = pathname.endsWith(step.url);
        const isCompleted = STEPS.slice(i + 1).some((step) =>
          pathname.endsWith(step.url)
        );
        const Icon = isCompleted ? Check : step.icon;

        return (
          <li
            key={step.name}
            aria-current={isCurrent ? "step" : undefined}
            className="relative overflow-hidden lg:flex-1"
          >
            <div>
              <span
                className={cn(
                  "absolute left-0 top-0 h-full w-1 bg-border lg:bottom-0 lg:top-auto lg:h-1 lg:w-full",
                  { "bg-primary": isCurrent || isCompleted }
                )}
                aria-hidden="true"
              />

              <span
                className={cn(
                  i !== 0 ? "lg:pl-9" : "",
                  "flex items-center px-6 py-5 text-sm font-medium"
                )}
              >
                <span
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors",
                    isCurrent || isCompleted
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>

                <span className="ml-4 h-full mt-0.5 flex min-w-0 flex-col justify-center">
                  <span
                    className={cn("text-sm font-semibold text-muted-foreground", {
                      "text-primary": isCompleted,
                      "text-foreground": isCurrent,
                    })}
                  >
                    {step.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {step.description}
                  </span>
                </span>
              </span>

              {/* separator */}
              {i !== 0 ? (
                <div className="absolute inset-0 hidden w-3 lg:block">
                  <svg
                    className="h-full w-full text-border"
                    viewBox="0 0 12 82"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0.5 0V31L10.5 41L0.5 51V82"
                      stroke="currentcolor"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Steps;
