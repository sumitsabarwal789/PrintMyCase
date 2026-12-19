import { Icons } from "@/components/Icons";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Phone from "@/components/Phone";
import { Reviews } from "@/components/Reviews";
import { buttonVariants } from "@/components/ui/button";
import EdgeBlurMarqueeHero, {
  type EdgeBlurMarqueeImage,
} from "@/components/ui/edge-blur-marquee-hero";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ImagePlus,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Customer photos that drift behind the hero, one list per row.
const HERO_ROWS: EdgeBlurMarqueeImage[][] = [
  [
    { src: "/testimonials/1.jpg", alt: "Smiling golden retriever in a forest" },
    { src: "/testimonials/couple.jpeg", alt: "Couple photo printed on a case" },
    { src: "/horse_phone.jpg", alt: "Girl kissing her horse" },
    { src: "/testimonials/4.jpg", alt: "Customer photo" },
  ],
  [
    { src: "/testimonials/family.jpeg", alt: "Family photo printed on a case" },
    { src: "/girl_with_dog.jpeg", alt: "Girl hugging her dog" },
    { src: "/testimonials/3.jpg", alt: "Customer photo" },
    { src: "/testimonials/couple2.webp", alt: "Couple photo" },
  ],
  [
    { src: "/testimonials/5.jpg", alt: "Customer photo" },
    { src: "/horse.jpg", alt: "Horse in a field" },
    { src: "/testimonials/1.jpg", alt: "Smiling golden retriever in a forest" },
    { src: "/testimonials/family.jpeg", alt: "Family photo printed on a case" },
  ],
];

const HERO_AVATARS = [
  "/users/user-7.jpeg",
  "/users/user-6.jpeg",
  "/users/user-8.jpg",
  "/users/user-9.jpg",
  "/users/user-5.jpg",
];

const FEATURES = [
  { icon: ShieldCheck, label: "High-quality, durable material" },
  { icon: BadgeCheck, label: "3 year print guarantee" },
  { icon: Smartphone, label: "All iPhone models supported" },
  { icon: Zap, label: "Wireless charging compatible" },
];

// Same three steps the configurator walks through.
const STEPS = [
  {
    icon: ImagePlus,
    title: "Add image",
    description: "Choose an image for your case",
  },
  {
    icon: Palette,
    title: "Customize design",
    description: "Make the case yours",
  },
  {
    icon: ShoppingBag,
    title: "Summary",
    description: "Review your final design",
  },
];

const CASE_DETAILS = [
  "High-quality silicone material",
  "Scratch- and fingerprint resistant coating",
  "Wireless charging compatible",
  "High quality printing",
];

const TESTIMONIALS = [
  {
    before:
      "The case feels durable and I even got a compliment on the design. Had the case for two and half months now and ",
    highlight: "the image is super clear.",
    after:
      " On the case I had before, the image started fading into yellow-ish colour after a couple of weeks. Love this new case!",
    name: "Amit Sharma",
    avatar: "/users/user-8.jpg",
  },
  {
    before:
      "I usually keep my keys in my pocket and that led to some pretty heavy scratch marks on all of my last phone cases. This one, besides a barely noticeable scratch on the corner, ",
    highlight: "looks brand new after a year of usage.",
    after: " Highly recommended!",
    name: "Priya Das",
    avatar: "/users/user-9.jpg",
  },
];

function Stars({ className }: { className?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`text-primary fill-primary ${className}`} />
      ))}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 tracking-tight text-balance font-bold leading-tight! text-foreground text-4xl md:text-5xl">
        {children}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="h-[calc(100svh-3.5rem)] min-h-[680px]">
        <EdgeBlurMarqueeHero
          rowImages={HERO_ROWS}
          cardWidth={220}
          cardHeight={280}
          phoneCardWidth={120}
          phoneCardHeight={152}
          radius={28}
          speed={30}
          rainbow={45}
          backdropWidth={64}
          backdropHeight={92}
          backdropOpacity={94}
          contentWidth={820}
          background="hsl(var(--background))"
          headline="Your image on a Custom Phone Case"
        >
          <div className="flex flex-col items-center text-center">
            <h1 className="tracking-tight text-balance font-bold leading-tight! text-foreground text-4xl sm:text-5xl md:text-6xl">
              Your image on a{" "}
              <span className="relative inline-block text-primary">
                Custom
                <Icons.underline className="pointer-events-none absolute inset-x-0 -bottom-3 text-primary/60" />
              </span>{" "}
              Phone Case
            </h1>
            <p className="mt-6 text-base sm:text-lg max-w-prose text-muted-foreground text-balance">
              Capture your favourite memories with your own{" "}
              <span className="font-semibold text-foreground">one-of-one</span>{" "}
              phone case. PrintMyCase allows you to protect your memories, not
              just your phone case.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/configure/upload"
                className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-8 text-base")}
              >
                Create your case now <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
              <Link
                href="#how-it-works"
                className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "h-12 rounded-full px-6 text-base")}
              >
                How it works
              </Link>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex -space-x-4">
                {HERO_AVATARS.map((src) => (
                  <img
                    key={src}
                    className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-background"
                    src={src}
                    alt="user image"
                  />
                ))}
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <Stars className="h-4 w-4" />
                <p className="text-sm">
                  <span className="font-semibold">1.250</span> Happy Customers
                </p>
              </div>
            </div>
          </div>
        </EdgeBlurMarqueeHero>
      </section>

      {/* Feature strip */}
      <section className="border-y border-border bg-card">
        <MaxWidthWrapper>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 py-8">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </MaxWidthWrapper>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-14 py-24">
        <MaxWidthWrapper>
          <SectionHeading eyebrow="How it works">
            Your case in three simple steps
          </SectionHeading>

          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, description }, i) => (
              <li
                key={title}
                className="relative rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <span className="absolute right-6 top-6 text-5xl font-bold text-secondary select-none">
                  0{i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </MaxWidthWrapper>
      </section>

      {/* Photo to case showcase */}
      <section className="pb-24">
        <MaxWidthWrapper>
          <div className="grid items-center gap-16 rounded-3xl bg-secondary px-6 py-16 sm:px-12 lg:grid-cols-2 lg:px-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                From photo to case
              </p>
              <h2 className="mt-3 tracking-tight text-balance font-bold leading-tight! text-foreground text-4xl md:text-5xl">
                Upload your photo and get your own case now
              </h2>

              <ul className="mt-8 space-y-3">
                {CASE_DETAILS.map((detail) => (
                  <li key={detail} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-4 w-4 stroke-[3px]" />
                    </span>
                    {detail}
                  </li>
                ))}
              </ul>

              <Link
                href="/configure/upload"
                className={cn(buttonVariants({ size: "lg" }), "mt-10 h-12 rounded-full px-8 text-base")}
              >
                Create your case now <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </div>

            <div className="relative flex items-center justify-center gap-6 sm:gap-10">
              <div className="w-40 sm:w-52 aspect-[3/4] overflow-hidden rounded-2xl bg-card shadow-xl ring-1 ring-border -rotate-3">
                <img
                  src="/girl_with_dog.jpeg"
                  alt="Customer photo of a girl with her dog"
                  className="h-full w-full object-cover"
                />
              </div>
              <img
                src="/arrow.png"
                alt=""
                aria-hidden="true"
                className="w-12 sm:w-16 shrink-0"
              />
              <Phone className="w-32 sm:w-44 rotate-3 rounded-[20px] sm:rounded-[28px]" imgSrc="/girl_with_dog.jpeg" />
            </div>
          </div>
        </MaxWidthWrapper>
      </section>

      {/* Testimonials */}
      <section className="bg-muted py-24">
        <MaxWidthWrapper>
          <SectionHeading eyebrow="Reviews">
            What our customers say
          </SectionHeading>

          <div className="mx-auto mt-16 grid max-w-5xl gap-6 lg:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <Stars className="h-5 w-5" />
                <blockquote className="mt-6 flex-1 text-lg leading-8">
                  &ldquo;{t.before}
                  <span className="rounded-sm bg-highlight px-1 text-highlight-foreground">
                    {t.highlight}
                  </span>
                  {t.after}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt=""
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 stroke-[3px] text-primary" />
                      Verified Purchase
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </MaxWidthWrapper>

        <div className="pt-8">
          <Reviews />
        </div>
      </section>

      {/* Closing call to action */}
      <section className="py-24">
        <MaxWidthWrapper>
          <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-16 text-center sm:px-16">
            <h2 className="mx-auto max-w-2xl tracking-tight text-balance font-bold leading-tight! text-background text-4xl md:text-5xl">
              Ready to make it yours?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-background/70 text-lg">
              Protect your memories, not just your phone.
            </p>
            <Link
              href="/configure/upload"
              className={cn(buttonVariants({ size: "lg" }), "mt-10 h-12 rounded-full px-8 text-base")}
            >
              Create your case now <ArrowRight className="h-4 w-4 ml-1.5" />
            </Link>
          </div>
        </MaxWidthWrapper>
      </section>
    </main>
  );
}
