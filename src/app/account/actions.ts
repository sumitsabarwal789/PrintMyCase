"use server";

import { db } from "@/db";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { PROFILE_COUNTRIES } from "./profile-options";

// Empty fields are saved as null.
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer`)
    .transform((value) => value || null);

const ProfileSchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\+?[0-9][0-9\s-]{6,18}$/.test(value),
      "Enter a valid phone number"
    )
    .transform((value) => value || null),
  street: optionalText(120),
  city: optionalText(60),
  state: optionalText(60),
  postalCode: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(value),
      "Enter a valid postal code"
    )
    .transform((value) => value || null),
  country: z
    .enum(["", ...PROFILE_COUNTRIES.map((c) => c.value)])
    .transform((value) => value || null),
});

export type ProfileField = keyof z.input<typeof ProfileSchema>;

export type ProfileState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<ProfileField, string>>;
};

export async function updateProfile(
  _prev: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user?.id || !user.email) {
    return { status: "error" };
  }

  const parsed = ProfileSchema.safeParse({
    phoneNumber: formData.get("phoneNumber") ?? "",
    street: formData.get("street") ?? "",
    city: formData.get("city") ?? "",
    state: formData.get("state") ?? "",
    postalCode: formData.get("postalCode") ?? "",
    country: formData.get("country") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors;
    const errors: ProfileState["errors"] = {};
    for (const [field, messages] of Object.entries(fieldErrors)) {
      if (messages?.[0]) errors[field as ProfileField] = messages[0];
    }
    return { status: "error", errors };
  }

  await db.user.upsert({
    where: { id: user.id },
    update: parsed.data,
    create: { id: user.id, email: user.email, ...parsed.data },
  });

  revalidatePath("/account");
  return { status: "success" };
}
