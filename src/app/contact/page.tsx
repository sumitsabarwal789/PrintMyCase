import Link from "next/link";
import { Clock, PackageSearch, RotateCcw } from "lucide-react";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import InfoPage from "@/components/InfoPage";
import { constructMetadata } from "@/lib/utils";
import ContactForm from "./ContactForm";

export const metadata = constructMetadata({
  title: "Contact us - PrintMyCase",
  description: "Questions about an order or your design? Send us a message.",
});

export default async function ContactPage() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  // Signed-in customers get their name and email filled in.
  const defaults = {
    name: [user?.given_name, user?.family_name].filter(Boolean).join(" "),
    email: user?.email ?? "",
  };

  return (
    <InfoPage
      eyebrow="Contact"
      title="We're here to help"
      intro="Questions about an order, your design or anything else? Send us a message and we'll get back to you."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <Clock className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-semibold text-foreground">Response time</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              We usually reply within 1-2 working days.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <PackageSearch className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-semibold text-foreground">Track an order</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              See the status and delivery estimate in{" "}
              <Link href="/account/orders" className="font-medium text-primary hover:underline">
                My orders
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <RotateCcw className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-semibold text-foreground">Damaged or faded case?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Every print has a 3 year guarantee. See our{" "}
              <Link href="/terms#returns" className="font-medium text-primary hover:underline">
                returns policy
              </Link>
              .
            </p>
          </div>
        </aside>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-2">
          <ContactForm defaults={defaults} />
        </div>
      </div>
    </InfoPage>
  );
}
