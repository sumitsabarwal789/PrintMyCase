// Kept out of actions.ts: a "use server" file may only export async functions.
export const CONTACT_TOPICS = [
  { value: "order", label: "An existing order" },
  { value: "design", label: "Help with my design" },
  { value: "returns", label: "Returns or a damaged case" },
  { value: "business", label: "Bulk or business orders" },
  { value: "other", label: "Something else" },
] as const;
