"use server";

import { z } from "zod";
import { db } from "@/db";
import {
  CaseColor,
  CaseFinish,
  CaseMaterial,
  PhoneModel,
} from "@/generated/prisma/browser";
import { getEditableConfiguration } from "@/lib/configuration";

export type SaveConfigArgs = {
  color: CaseColor;
  finish: CaseFinish;
  material: CaseMaterial;
  model: PhoneModel;
  configId: string;
};

// Validated here because a server action can be called with any payload, not only the one
// the designer page sends.
const Input = z.object({
  color: z.enum(CaseColor),
  finish: z.enum(CaseFinish),
  material: z.enum(CaseMaterial),
  model: z.enum(PhoneModel),
  configId: z.string().min(1).max(64),
});

export async function saveConfig(args: SaveConfigArgs) {
  const { configId, color, finish, material, model } = Input.parse(args);

  const editable = await getEditableConfiguration(configId);
  if (!editable.ok) throw new Error("This design can no longer be changed");

  await db.configuration.update({
    where: { id: configId },
    data: { color, finish, material, model },
  });
}
