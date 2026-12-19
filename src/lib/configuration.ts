import "server-only";

import { db } from "@/db";

// Designs are created before sign-in, so they have no owner to check. Their cuid ids are hard to
// guess, but they do appear in URLs (and in Stripe's cancel_url). Once a design has been paid
// for it is locked, so a leaked id can no longer change what gets printed for that order.
export async function getEditableConfiguration(configId: string) {
  const configuration = await db.configuration.findUnique({
    where: { id: configId },
    select: { id: true, Order: { where: { isPaid: true }, select: { id: true }, take: 1 } },
  });

  if (!configuration) return { ok: false as const, reason: "not_found" as const };
  if (configuration.Order.length > 0) return { ok: false as const, reason: "locked" as const };
  return { ok: true as const };
}
