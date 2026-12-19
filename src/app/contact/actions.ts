"use server";

import { Resend } from "resend";
import { z } from "zod";
import { EMAIL_FROM } from "@/config/email";
import { CONTACT_TOPICS } from "./contact-options";
import { RATE_LIMITS, clientIp, rateLimit } from "@/lib/rate-limit";

const resend = new Resend(process.env.RESEND_API_KEY);

const ContactSchema = z.object({
  // Line breaks are removed because the name goes into the email subject line.
  name: z
    .string()
    .transform((value) => value.replace(/[\r\n]+/g, " ").trim())
    .pipe(z.string().min(1, "Enter your name").max(80, "Must be 80 characters or fewer")),
  email: z.email("Enter a valid email address").trim().max(120),
  topic: z.enum(CONTACT_TOPICS.map((t) => t.value), "Choose a topic"),
  orderNumber: z.string().trim().max(40, "Must be 40 characters or fewer"),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(2000, "Must be 2000 characters or fewer"),
});

export type ContactField = keyof z.input<typeof ContactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<ContactField, string>>;
  rateLimited?: boolean;
};

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: hidden from people, so only bots fill it. Pretend it worked.
  if (formData.get("company")) return { status: "success" };

  // Each message emails the admin inbox, so cap how often one visitor can send.
  if (!rateLimit(`contact:${await clientIp()}`, RATE_LIMITS.contact)) {
    return { status: "error", rateLimited: true };
  }

  const parsed = ContactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    topic: formData.get("topic") ?? "",
    orderNumber: formData.get("orderNumber") ?? "",
    message: formData.get("message") ?? "",
  });

  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    const errors: ContactState["errors"] = {};
    for (const [field, messages] of Object.entries(fieldErrors)) {
      if (messages?.[0]) errors[field as ContactField] = messages[0];
    }
    return { status: "error", errors };
  }

  const recipient = process.env.ADMIN_EMAIL;
  if (!recipient) {
    console.error("Contact form: ADMIN_EMAIL is not set");
    return { status: "error" };
  }

  const { name, email, topic, orderNumber, message } = parsed.data;
  const topicLabel = CONTACT_TOPICS.find((t) => t.value === topic)!.label;

  const { error } = await resend.emails.send({
    from: EMAIL_FROM,
    to: [recipient],
    replyTo: email,
    subject: `Contact form: ${topicLabel} from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topicLabel}`,
      orderNumber ? `Order number: ${orderNumber}` : null,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  });

  if (error) {
    console.error("Contact form: email failed to send", error.name);
    return { status: "error" };
  }

  return { status: "success" };
}
