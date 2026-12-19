import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ImagePlus,
  Leaf,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import InfoPage from "@/components/InfoPage";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem, MotionProvider } from "@/components/home/motion";
import { cn, constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "About us - PrintMyCase",
  description: "Why we print custom phone cases, and how we make them last.",
});

const VALUES = [
  {
    icon: Heart,
    title: "Your memories first",
    body: "A phone case is something you look at every day. We think it should show the people, pets and places you love.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    body: "Scratch- and fingerprint resistant coating, TPU shock absorption and a 3 year print guarantee on every case.",
  },
  {
    icon: Leaf,
    title: "Kinder packaging",
    body: "Every case ships in packaging made from recycled materials.",
  },
  {
    icon: Truck,
    title: "Fast delivery",
    body: "Each case is printed to order and usually arrives within 4-5 days.",
  },
];

const STEPS = [
  { icon: ImagePlus, title: "Upload", body: "Pick a favourite photo." },
  { icon: Palette, title: "Design", body: "Position it and choose your finish." },
  { icon: ShoppingBag, title: "Order", body: "We print and ship it to your door." },
];

export default function AboutPage() {
  return (
    <MotionProvider>
      <InfoPage
        eyebrow="About us"
        title="Protect your memories, not just your phone"
        intro="PrintMyCase turns your favourite photos into high-quality, one-of-one phone cases. Upload an image, make it yours, and we'll print it for you."
      >
        <Reveal>
          <div className="grid items-center gap-10 rounded-3xl bg-secondary p-8 sm:p-12 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Our story
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  We started PrintMyCase because generic cases all look the same, and
                  custom ones often fade within weeks. We wanted a case that feels
                  personal and still looks new a year later.
                </p>
                <p>
                  So we built a simple designer that takes you from photo to finished
                  case in a few minutes, and paired it with durable materials and
                  sharp, long-lasting printing.
                </p>
              </div>
            </div>
            <Stagger as="ol" className="grid gap-4">
              {STEPS.map(({ icon: Icon, title, body }, i) => (
                <StaggerItem
                  as="li"
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">
                      {i + 1}. {title}
                    </p>
                    <p className="text-sm text-muted-foreground">{body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>

        <Reveal className="mt-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            What we care about
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Made with care, built to last
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, body }) => (
            <StaggerItem
              key={title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-20 flex flex-col items-center gap-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Ready to make yours?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/configure/upload"
              className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-base")}
            >
              Create your case <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "h-12 px-6 text-base")}
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </InfoPage>
    </MotionProvider>
  );
}
