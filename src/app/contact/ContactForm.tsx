"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import { useActionState, useState } from "react";
import { sendContactMessage, type ContactField, type ContactState } from "./actions";
import { CONTACT_TOPICS } from "./contact-options";

// Same field styling as the account profile form.
const inputClass =
  "w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive disabled:opacity-60";

type Defaults = { name: string; email: string };

const ErrorText = ({ name, error }: { name: ContactField; error?: string }) =>
  error ? (
    <p id={`contact-${name}-error`} className="text-sm text-destructive">
      {error}
    </p>
  ) : null;

const Fields = ({ defaults, onSent }: { defaults: Defaults; onSent: () => void }) => {
  const { toast } = useToast();
  const [state, formAction, isPending] = useActionState<ContactState, FormData>(
    async (prev, formData) => {
      const result = await sendContactMessage(prev, formData);
      if (result.status === "success") onSent();
      else if (result.rateLimited) {
        toast({
          title: "Too many messages",
          description: "Please wait a few minutes before sending another message.",
          variant: "destructive",
        });
      } else if (!result.errors) {
        toast({
          title: "Message not sent",
          description: "There was an error on our end. Please try again.",
          variant: "destructive",
        });
      }
      return result;
    },
    { status: "idle" }
  );

  const field = (name: ContactField) => {
    const error = state.errors?.[name];
    return {
      id: `contact-${name}`,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
    } as const;
  };
  return (
    <form action={formAction} noValidate>
      <fieldset disabled={isPending} className="grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Send us a message</legend>

        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <input {...field("name")} autoComplete="name" defaultValue={defaults.name} className={cn(inputClass, "h-10")} />
          <ErrorText name="name" error={state.errors?.name} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <input {...field("email")} type="email" autoComplete="email" defaultValue={defaults.email} className={cn(inputClass, "h-10")} />
          <ErrorText name="email" error={state.errors?.email} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="contact-topic">Topic</Label>
          <select {...field("topic")} defaultValue="" className={cn(inputClass, "h-10")}>
            <option value="" disabled>
              Choose a topic
            </option>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
          <ErrorText name="topic" error={state.errors?.topic} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="contact-orderNumber">
            Order number <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <input {...field("orderNumber")} autoComplete="off" className={cn(inputClass, "h-10")} />
          <ErrorText name="orderNumber" error={state.errors?.orderNumber} />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="contact-message">Message</Label>
          <textarea {...field("message")} rows={6} className={cn(inputClass, "resize-y py-2")} />
          <ErrorText name="message" error={state.errors?.message} />
        </div>

        {/* Honeypot for bots; hidden from people and assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>

      <div className="mt-6 flex justify-end">
        <Button type="submit" size="lg" isLoading={isPending} disabled={isPending} loadingText="Sending">
          Send message
        </Button>
      </div>
    </form>
  );
};

const ContactForm = ({ defaults }: { defaults: Defaults }) => {
  const [sent, setSent] = useState(false);
  const [formKey, setFormKey] = useState(0);

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground">Message sent</h2>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Thanks for getting in touch. We usually reply within 1-2 working days.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setFormKey((k) => k + 1);
            setSent(false);
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return <Fields key={formKey} defaults={defaults} onSent={() => setSent(true)} />;
};

export default ContactForm;
