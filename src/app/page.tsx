import {
  CountUp,
  DrawLine,
  DrawUnderline,
  GlowBackdrop,
  MotionProvider,
  PrintShowcase,
  Reveal,
  Stagger,
  StaggerItem,
  Ticker,
} from "@/components/home/motion";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Reviews } from "@/components/Reviews";
import { buttonVariants } from "@/components/ui/button";
import EdgeBlurMarqueeHero, {
  type EdgeBlurMarqueeImage,
} from "@/components/ui/edge-blur-marquee-hero";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ImagePlus,
  Palette,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import Link from "next/link";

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
  { icon: Sparkles, label: "Scratch- and fingerprint resistant coating" },
  { icon: Printer, label: "High quality printing" },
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

const ctaClass = "h-12 rounded-full px-8 text-base";

function Stars({ className }: { className?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn("text-primary fill-primary", className)} />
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
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 tracking-tight text-balance font-bold leading-tight! text-foreground text-4xl md:text-5xl">
        {children}
      </h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <MotionProvider>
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
            <Stagger onMount delay={0.15} className="flex flex-col items-center text-center">
              <StaggerItem>
                <h1 className="tracking-tight text-balance font-bold leading-tight! text-foreground text-4xl sm:text-5xl md:text-6xl">
                  Your image on a{" "}
                  <span className="relative inline-block text-primary">
                    Custom
                    <DrawUnderline
                      delay={0.9}
                      className="pointer-events-none absolute inset-x-0 -bottom-3 text-primary/60"
                    />
                  </span>{" "}
                  Phone Case
                </h1>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-6 text-base sm:text-lg max-w-prose text-muted-foreground text-balance">
                  Capture your favourite memories with your own{" "}
                  <span className="font-semibold text-foreground">one-of-one</span>{" "}
                  phone case. PrintMyCase allows you to protect your memories,
                  not just your phone case.
                </p>
              </StaggerItem>

              <StaggerItem className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/configure/upload"
                  className={cn(buttonVariants({ size: "lg" }), ctaClass, "btn-shine group")}
                >
                  Create your case now
                  <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#how-it-works"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "ghost" }),
                    "h-12 rounded-full px-6 text-base"
                  )}
                >
                  How it works
                </Link>
              </StaggerItem>

              <StaggerItem className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex -space-x-4">
                  {HERO_AVATARS.map((src) => (
                    <img
                      key={src}
                      className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-background transition-transform hover:-translate-y-1"
                      src={src}
                      alt="user image"
                    />
                  ))}
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <Stars className="h-4 w-4" />
                  <p className="text-sm">
                    <CountUp to={1250} className="font-semibold tabular-nums" />{" "}
                    Happy Customers
                  </p>
                </div>
              </StaggerItem>
            </Stagger>
          </EdgeBlurMarqueeHero>
        </section>

        {/* Feature ticker */}
        <section className="border-y border-border bg-card py-5">
          <Ticker>
            {FEATURES.map(({ icon: Icon, label }) => (
              <span key={label} className="mx-8 flex items-center gap-3 whitespace-nowrap">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium">{label}</span>
              </span>
            ))}
          </Ticker>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-14 py-24">
          <MaxWidthWrapper>
            <SectionHeading eyebrow="How it works">
              Your case in three simple steps
            </SectionHeading>

            <div className="relative mt-16">
              <DrawLine className="absolute left-[16%] right-[16%] top-14 hidden h-0.5 bg-linear-to-r from-primary/0 via-primary/50 to-primary/0 md:block" />
              <Stagger as="ol" gap={0.18} className="relative grid gap-6 md:grid-cols-3">
                {STEPS.map(({ icon: Icon, title, description }, i) => (
                  <StaggerItem
                    as="li"
                    key={title}
                    className="group relative rounded-2xl border border-border bg-card p-8 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lg"
                  >
                    <span className="absolute right-6 top-6 text-5xl font-bold text-secondary select-none transition-colors group-hover:text-primary/15">
                      0{i + 1}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 text-muted-foreground">{description}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </MaxWidthWrapper>
        </section>

        {/* Photo to case showcase */}
        <section className="pb-24">
          <MaxWidthWrapper>
            <div className="grid items-center gap-16 overflow-hidden rounded-3xl bg-secondary px-6 py-16 sm:px-12 lg:grid-cols-2 lg:px-16">
              <Stagger>
                <StaggerItem>
                  <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                    From photo to case
                  </p>
                  <h2 className="mt-3 tracking-tight text-balance font-bold leading-tight! text-foreground text-4xl md:text-5xl">
                    Upload your photo and get your own case now
                  </h2>
                </StaggerItem>

                <Stagger as="ul" gap={0.1} delay={0.2} className="mt-8 space-y-3">
                  {CASE_DETAILS.map((detail) => (
                    <StaggerItem as="li" key={detail} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-4 w-4 stroke-[3px]" />
                      </span>
                      {detail}
                    </StaggerItem>
                  ))}
                </Stagger>

                <StaggerItem>
                  <Link
                    href="/configure/upload"
                    className={cn(buttonVariants({ size: "lg" }), ctaClass, "mt-10 group")}
                  >
                    Create your case now
                    <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </StaggerItem>
              </Stagger>

              <PrintShowcase
                photo="/girl_with_dog.jpeg"
                photoAlt="Customer photo of a girl with her dog"
              />
            </div>
          </MaxWidthWrapper>
        </section>

        {/* Testimonials */}
        <section className="bg-muted py-24">
          <MaxWidthWrapper>
            <SectionHeading eyebrow="Reviews">What our customers say</SectionHeading>

            <Stagger gap={0.15} className="mx-auto mt-16 grid max-w-5xl gap-6 lg:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <StaggerItem key={t.name}>
                  <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg">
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
                </StaggerItem>
              ))}
            </Stagger>
          </MaxWidthWrapper>

          <div className="pt-8">
            <Reviews />
          </div>
        </section>

        {/* Closing call to action */}
        <section className="py-24">
          <MaxWidthWrapper>
            <Reveal>
              <div className="relative isolate overflow-hidden rounded-3xl bg-foreground px-6 py-16 text-center sm:px-16">
                <GlowBackdrop />
                <h2 className="relative mx-auto max-w-2xl tracking-tight text-balance font-bold leading-tight! text-background text-4xl md:text-5xl">
                  Ready to make it yours?
                </h2>
                <p className="relative mx-auto mt-4 max-w-xl text-background/70 text-lg">
                  Protect your memories, not just your phone.
                </p>
                <Link
                  href="/configure/upload"
                  className={cn(buttonVariants({ size: "lg" }), ctaClass, "relative mt-10 btn-shine group")}
                >
                  Create your case now
                  <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </MaxWidthWrapper>
        </section>
      </main>
    </MotionProvider>
  );
}
