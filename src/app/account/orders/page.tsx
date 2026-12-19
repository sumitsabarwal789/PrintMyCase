import Phone from "@/components/Phone";
import { buttonVariants } from "@/components/ui/button";
import { db } from "@/db";
import type { OrderStatus } from "@/generated/prisma/browser";
import {
  cn,
  constructMetadata,
  formatPrice,
  getEstimatedDelivery,
} from "@/lib/utils";
import {
  COLORS,
  FINISHES,
  MATERIALS,
  MODELS,
} from "@/validators/option-validators";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { ArrowRight, Package } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = constructMetadata({
  title: "My orders - PrintMyCase",
});

const STATUS_STYLES: Record<OrderStatus, { label: string; className: string }> =
  {
    awaiting_shipment: {
      label: "Awaiting shipment",
      className: "bg-amber-50 text-amber-700 ring-amber-600/20",
    },
    shipped: {
      label: "Shipped",
      className: "bg-blue-50 text-blue-700 ring-blue-600/20",
    },
    fulfilled: {
      label: "Delivered",
      className: "bg-green-50 text-green-700 ring-green-600/20",
    },
  };

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// e.g. "20 – 21 Dec 2026", or "31 Dec 2026 – 1 Jan 2027" across months/years.
const formatDateRange = (start: Date, end: Date) => {
  if (start.getFullYear() !== end.getFullYear()) {
    return `${formatDate(start)} – ${formatDate(end)}`;
  }
  const sameMonth = start.getMonth() === end.getMonth();
  const startText = start.toLocaleDateString("en-IN", {
    day: "numeric",
    ...(sameMonth ? {} : { month: "short" }),
  });
  return `${startText} – ${formatDate(end)}`;
};

const labelFor = (
  options: readonly { label: string; value: string }[],
  value: string | null
) => options.find((option) => option.value === value)?.label ?? "—";

const Page = async () => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user?.id) {
    redirect("/api/auth/login");
  }

  // Unpaid orders are abandoned checkouts, so only paid ones are shown.
  const orders = await db.order.findMany({
    where: { userId: user.id, isPaid: true },
    orderBy: { createdAt: "desc" },
    include: { configuration: true, shippingAddress: true },
  });

  return (
    <div>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          My orders
        </h1>
        <p className="text-muted-foreground">
          Track your custom cases and see what you've ordered.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-border py-12 gap-3 text-center">
          <Package className="h-10 w-10 text-muted-foreground" />
          <h2 className="text-xl font-semibold text-foreground">
            No orders yet
          </h2>
          <p className="max-w-sm text-muted-foreground">
            Once you order a custom case, you'll be able to track it here.
          </p>
          <Link
            href="/configure/upload"
            className={cn(buttonVariants(), "mt-4 gap-1.5")}
          >
            Create your case
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <ul className="mt-8 flex flex-col gap-6">
          {orders.map((order) => {
            const { configuration, shippingAddress } = order;
            const status = STATUS_STYLES[order.status];
            const colorTw = COLORS.find(
              (color) => color.value === configuration.color
            )?.tw;
            const delivery = getEstimatedDelivery(order.createdAt);

            return (
              <li
                key={order.id}
                className="overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border"
              >
                <div className="flex flex-col gap-2 border-b border-border bg-muted px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
                    <div>
                      <p className="text-muted-foreground">Order number</p>
                      <p className="font-medium text-foreground">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Placed on</p>
                      <p className="font-medium text-foreground">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total</p>
                      <p className="font-medium text-foreground">
                        {formatPrice(order.amount)}
                      </p>
                    </div>
                    {order.status !== "fulfilled" ? (
                      <div>
                        <p className="text-muted-foreground">Estimated delivery</p>
                        <p className="font-medium text-green-700">
                          {formatDateRange(delivery.earliest, delivery.latest)}
                        </p>
                      </div>
                    ) : null}
                  </div>
                  <span
                    className={cn(
                      "inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset",
                      status.className
                    )}
                  >
                    {status.label}
                  </span>
                </div>

                <div className="flex flex-col gap-6 p-6 sm:flex-row">
                  {configuration.croppedImageUrl ? (
                    <Phone
                      imgSrc={configuration.croppedImageUrl}
                      className={cn(
                        colorTw ? `bg-${colorTw}` : "bg-zinc-900",
                        "w-24 shrink-0 self-center sm:self-start"
                      )}
                    />
                  ) : null}

                  <div className="grid flex-1 gap-6 text-sm sm:grid-cols-2">
                    <div>
                      <p className="font-medium text-foreground">
                        Custom {labelFor(MODELS.options, configuration.model)}{" "}
                        Case
                      </p>
                      <dl className="mt-2 space-y-1 text-muted-foreground">
                        <div className="flex gap-1">
                          <dt>Color:</dt>
                          <dd>{labelFor(COLORS, configuration.color)}</dd>
                        </div>
                        <div className="flex gap-1">
                          <dt>Material:</dt>
                          <dd>
                            {labelFor(MATERIALS.options, configuration.material)}
                          </dd>
                        </div>
                        <div className="flex gap-1">
                          <dt>Finish:</dt>
                          <dd>
                            {labelFor(FINISHES.options, configuration.finish)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {shippingAddress ? (
                      <div>
                        <p className="font-medium text-foreground">Shipping to</p>
                        <address className="mt-2 not-italic text-muted-foreground">
                          <span className="block">{shippingAddress.name}</span>
                          <span className="block">
                            {shippingAddress.street}
                          </span>
                          <span className="block">
                            {shippingAddress.postalCode} {shippingAddress.city}
                            {shippingAddress.state
                              ? `, ${shippingAddress.state}`
                              : ""}
                          </span>
                        </address>
                      </div>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Page;
