import { buttonVariants } from "@/components/ui/button";
import { db } from "@/db";
import { cn, constructMetadata, formatPrice } from "@/lib/utils";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { ArrowRight, CalendarDays, Mail, Package, User } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import ProfileForm, { type ProfileValues } from "./ProfileForm";
import { PROFILE_COUNTRIES } from "./profile-options";

export const metadata = constructMetadata({
  title: "My account - PrintMyCase",
});

const Page = async () => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user?.id) {
    redirect("/api/auth/login");
  }

  // Unpaid orders are abandoned checkouts, so only paid ones count.
  const [dbUser, orderCount, latestOrder] = await Promise.all([
    db.user.findUnique({ where: { id: user.id } }),
    db.order.count({ where: { userId: user.id, isPaid: true } }),
    db.order.findFirst({
      where: { userId: user.id, isPaid: true },
      orderBy: { createdAt: "desc" },
      include: { shippingAddress: true },
    }),
  ]);

  const name =
    [user.given_name, user.family_name].filter(Boolean).join(" ") || "—";

  // Until an address is saved, start from the last order's shipping address.
  const hasSavedAddress = Boolean(
    dbUser?.street || dbUser?.city || dbUser?.postalCode || dbUser?.country
  );
  const hasSavedDetails = hasSavedAddress || Boolean(dbUser?.phoneNumber);
  const lastShipping = latestOrder?.shippingAddress;
  const knownCountry = (code?: string | null) =>
    PROFILE_COUNTRIES.some((c) => c.value === code) ? code! : "";

  const defaults: ProfileValues = {
    phoneNumber: dbUser?.phoneNumber ?? "",
    street: (hasSavedAddress ? dbUser?.street : lastShipping?.street) ?? "",
    city: (hasSavedAddress ? dbUser?.city : lastShipping?.city) ?? "",
    state: (hasSavedAddress ? dbUser?.state : lastShipping?.state) ?? "",
    postalCode:
      (hasSavedAddress ? dbUser?.postalCode : lastShipping?.postalCode) ?? "",
    country: knownCountry(
      hasSavedAddress ? dbUser?.country : lastShipping?.country
    ),
  };

  const memberSince = dbUser?.createdAt.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Overview
      </h1>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Personal details</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <User className="mt-0.5 h-4 w-4 text-muted-foreground" />
            <div>
              <dt className="text-muted-foreground">Name</dt>
              <dd className="font-medium">{name}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="truncate font-medium">{user.email ?? "—"}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />
            <div>
              <dt className="text-muted-foreground">Member since</dt>
              <dd className="font-medium">{memberSince ?? "—"}</dd>
            </div>
          </div>
        </dl>
        <p className="mt-4 text-xs text-muted-foreground">
          Your name and email come from your sign-in account.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Contact &amp; address</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {hasSavedDetails || !lastShipping
            ? "Keep your phone number and address up to date."
            : "We've filled this in from your last order. Save it to keep it on your account."}
        </p>
        <div className="mt-6">
          <ProfileForm defaults={defaults} hasSavedDetails={hasSavedDetails} />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">My orders</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {orderCount === 0
                ? "You haven't ordered a case yet."
                : `${orderCount} ${orderCount === 1 ? "order" : "orders"} placed${
                    latestOrder
                      ? `, most recent ${formatPrice(latestOrder.amount)}`
                      : ""
                  }.`}
            </p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Package className="h-5 w-5" />
          </span>
        </div>

        <Link
          href={orderCount === 0 ? "/configure/upload" : "/account/orders"}
          className={cn(buttonVariants(), "mt-6 gap-1.5")}
        >
          {orderCount === 0 ? "Create your case" : "View my orders"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
};

export default Page;
