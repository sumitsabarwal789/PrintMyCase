import { Icons } from "@/components/Icons";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Phone from "@/components/Phone";
import { Reviews } from "@/components/Reviews";
import { buttonVariants } from "@/components/ui/button";
import EdgeBlurMarqueeHero, {
  type EdgeBlurMarqueeImage,
} from "@/components/ui/edge-blur-marquee-hero";
import { ArrowRight, Check, Star } from "lucide-react";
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

const HERO_FEATURES = [
  "High-quality, durable material",
  "3 year print guarantee",
  "All iPhone models supported",
];

const HERO_AVATARS = [
  "/users/user-7.jpeg",
  "/users/user-6.jpeg",
  "/users/user-8.jpg",
  "/users/user-9.jpg",
  "/users/user-5.jpg",
];

export default function Home() {
  return (
    <main className="bg-background">
      <section className="h-[calc(100svh-3.5rem)] min-h-[680px]">
        <EdgeBlurMarqueeHero
          rowImages={HERO_ROWS}
          cardWidth={220}
          cardHeight={280}
          phoneCardWidth={120}
          phoneCardHeight={152}
          radius={28}
          speed={30}
          rainbow={60}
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
              <span className="bg-primary px-2 text-primary-foreground rounded-sm">
                Custom
              </span>{" "}
              Phone Case
            </h1>
            <p className="mt-5 text-base sm:text-lg max-w-prose text-muted-foreground text-balance">
              Capture your favourite memories with your own{" "}
              <span className="font-semibold text-foreground">one-of-one</span>{" "}
              phone case. PrintMyCase allows you to protect your memories, not
              just your phone case.
            </p>

            <ul className="mt-5 flex flex-col sm:flex-row flex-wrap justify-center gap-x-6 gap-y-2 text-sm sm:text-base font-medium">
              {HERO_FEATURES.map((feature) => (
                <li key={feature} className="flex gap-1.5 items-center">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href="/configure/upload"
              className={buttonVariants({ size: "lg", className: "mt-7" })}
            >
              Create your case now <ArrowRight className="h-4 w-4 ml-1.5" />
            </Link>

            <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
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
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-primary fill-primary" />
                  ))}
                </div>
                <p>
                  <span className="font-semibold">1.250</span> Happy Customers
                </p>
              </div>
            </div>
          </div>
        </EdgeBlurMarqueeHero>
      </section>

      {/* value proposition section */}
      <section className=" bg-muted py-24">
        <MaxWidthWrapper
          className="flex flex-col items-center gap-16
sm:gap-32"
        >
          <div
            className="flex flex-col lg:flex-row items-center gap-4
sm:gap-6"
          >
            <h2
              className="order-1 mt-2 tracking-tight text-center
text-balance leading-tight! font-bold text-5xl md:text-6xl
text-foreground"
            >
              What our{" "}
              <span className="relative px-2">
                customers{" "}
                <Icons.underline className="hidden sm:block pointer-events-none absolute inset-x-0 -bottom-6 text-primary" />
              </span>{" "}
              say
            </h2>
            <img
              src="/logo-2.png"
              alt="image"
              className="w-24 order-0 lg:order-2 pt-1"
            />
          </div>

          {/* Customer review section */}
          <div
            className="mx-auto grid max-w-2xl grid-cols-1 px-4 lg:mx-0
1g:max-w-none lg:grid-cols-2 gap-y-16"
          >
            <div className="flex flex-auto flex-col gap-4 lg:pr-8 x1:pr-20">
              <div className="flex gap-0.5 mb-2">
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5 text-primary fill-primary" />
              </div>
              <div className="text-lg leading-8">
                <p>
                  "The case feels durable and I even got a compliment on the
                  design. Had the case for two and half months now and{" "}
                  <span className="px-2 bg-highlight text-highlight-foreground rounded-sm space-x-2">
                    the image is super clear.{" "}
                  </span>{" "}
                  On the case I had before , the image started fading into
                  yrllow-ish colour after a couple of weeks. Love this new Case"{" "}
                </p>
              </div>

              <div className="flex gap-4 mt-2">
                <img
                  src="/users/user-8.jpg"
                  alt=""
                  className="rounded-full w-12 h-12"
                />
                <div className="flez flex-col">
                  <p className="font-semibold">Amit Sharma</p>
                  <div className="flex gap-1.5 items-center text-muted-foreground">
                    <Check className="h-4 w-4 stroke-[3px] text-primary" />
                    <p className="text-sm">Verified Purchase</p>
                  </div>
                </div>
              </div>
            </div>

            {/* customer 2 */}
            <div className="flex flex-auto flex-col gap-4 lg:pr-8 x1:pr-20">
              <div className="flex gap-0.5 mb-2">
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5  text-primary fill-primary" />
                <Star className="h-5 w-5 text-primary fill-primary" />
              </div>
              <div className="text-lg leading-8">
                <p>
                  "I usually keep my keys in my pocket and that led to some
                  pretty heavy scratch marks on all of my last phone cases the
                  image is super clear. This one besides a barely noticible
                  scratch on the corner.
                  <span className="px-2 bg-highlight text-highlight-foreground rounded-sm space-x-2">
                    looks brand new after a year of usage.{" "}
                  </span>{" "}
                  Highly Recommended!"{" "}
                </p>
              </div>

              <div className="flex gap-4 mt-2">
                <img
                  src="/users/user-9.jpg"
                  alt=""
                  className="rounded-full w-12 h-12"
                />
                <div className="flez flex-col">
                  <p className="font-semibold">Priya Das</p>
                  <div className="flex gap-1.5 items-center text-muted-foreground">
                    <Check className="h-4 w-4 stroke-[3px] text-primary" />
                    <p className="text-sm">Verified Purchase</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MaxWidthWrapper>

        <div className="pt-16">
          <Reviews />
        </div>
      </section>

      {/* buying section */}
      <section className="py-4">
        <MaxWidthWrapper className="py-24">
          <div className="mb-12 px-6 lg:px-8">
            <div className="mx-auto max-w-2xl sm:text-center">
              <h2 className="order-1  tracking-tight text-center text-balance leading-tight! font-bold text-5xl md:text-6xl text-foreground my-2">
                Upload your photo and get{" "}
                <span className="relative px-2 bg-primary text-primary-foreground rounded-sm py-1">
                  your own case
                </span>{" "}
                now
              </h2>
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-6 lg:px-8 pt-10">
            <div className="relative flex flex-col items-center md:grid grid-cols-2 gap-40">
              <img
                src="/arrow.png"
                className="absolute top-100 md:top-1/2 -translate-y-1/2 z-10 left-1/2 -translate-x-1/2 rotate-90 md:rotate-0"
              />

              <div className="relative h-80 md:h-full w-full md:justify-self-end max-w-sm rounded-xl bg-gray-900/5 ring-inset ring-gray-900/10 lg:rounded-2xl">
                <img
                  src="/girl_with_dog.jpeg"
                  className="rounded-md object-cover bg-white shadow-2xl ring-1 ring-gray-900/10 h-full w-full"
                />
              </div>

              <Phone className="w-60" imgSrc="/girl_with_dog.jpeg" />
            </div>
          </div>

          <ul className="mx-auto mt-12 max-w-prose sm:text-lg space-y-2 w-fit">
            <li className="w-fit">
              <Check className="h-5 w-5 text-primary inline mr-1.5" />
              High-quality silicone material
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-primary inline mr-1.5" />
              Scratch- and fingerprint resistant coating
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-primary inline mr-1.5" />
              Wireless charging compatible
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-primary inline mr-1.5" />
              High quality Printing
            </li>

            <div className="flex justify-center">
              <Link
                className={buttonVariants({
                  size: "lg",
                  className: "mx-auto mt-8",
                })}
                href="/configure/upload"
              >
                Create your case now <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </div>
          </ul>
        </MaxWidthWrapper>
      </section>
    </main>
  );
}
