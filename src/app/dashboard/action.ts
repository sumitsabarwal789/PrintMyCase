"use server";

import { z } from "zod";
import { db } from "@/db";
import { OrderStatus } from "@/generated/prisma/browser";
import { getAdminUser } from "@/lib/auth";

const Input = z.object({
  id: z.string().min(1).max(64),
  newStatus: z.enum(OrderStatus),
});

// Server actions are public POST endpoints: anyone can call this directly, not only the
// dashboard. So it checks for the admin itself instead of trusting the page that renders it.
export const changeOrderStatus = async (input: {
  id: string;
  newStatus: OrderStatus;
}) => {
  const admin = await getAdminUser();
  if (!admin) throw new Error("Not authorized");

  const { id, newStatus } = Input.parse(input);

  await db.order.update({
    where: { id },
    data: { status: newStatus },
  });
};
