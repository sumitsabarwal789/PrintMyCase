"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { useActionState, useEffect } from "react";
import {
  updateProfile,
  type ProfileField,
  type ProfileState,
} from "./actions";
import { PROFILE_COUNTRIES } from "./profile-options";

export type ProfileValues = Record<ProfileField, string>;

const inputClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive";

const FIELDS: {
  name: Exclude<ProfileField, "country">;
  label: string;
  autoComplete: string;
  type?: string;
  placeholder?: string;
  wide?: boolean;
}[] = [
  {
    name: "phoneNumber",
    label: "Phone number",
    autoComplete: "tel",
    type: "tel",
    placeholder: "+91 98765 43210",
    wide: true,
  },
  {
    name: "street",
    label: "Street address",
    autoComplete: "street-address",
    wide: true,
  },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "postalCode", label: "Postal code", autoComplete: "postal-code" },
];

const ProfileForm = ({ defaults }: { defaults: ProfileValues }) => {
  const { toast } = useToast();
  const [state, formAction, isPending] = useActionState<ProfileState, FormData>(
    updateProfile,
    { status: "idle" }
  );

  useEffect(() => {
    if (state.status === "success") {
      toast({ title: "Details saved", description: "Your profile is up to date." });
    } else if (state.status === "error" && !state.errors) {
      toast({
        title: "Something went wrong",
        description: "There was an error on our end. Please try again.",
        variant: "destructive",
      });
    }
  }, [state, toast]);

  const errorFor = (name: ProfileField) => state.errors?.[name];

  return (
    <form action={formAction} noValidate className="grid gap-4 sm:grid-cols-2">
      {FIELDS.map((field) => {
        const error = errorFor(field.name);
        const id = `profile-${field.name}`;
        return (
          <div key={field.name} className={cn("grid gap-2", field.wide && "sm:col-span-2")}>
            <Label htmlFor={id}>{field.label}</Label>
            <input
              id={id}
              name={field.name}
              type={field.type ?? "text"}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              defaultValue={defaults[field.name]}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              className={inputClass}
            />
            {error ? (
              <p id={`${id}-error`} className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className="grid gap-2">
        <Label htmlFor="profile-country">Country</Label>
        <select
          id="profile-country"
          name="country"
          autoComplete="country"
          defaultValue={defaults.country}
          aria-invalid={errorFor("country") ? true : undefined}
          className={inputClass}
        >
          <option value="">Select a country</option>
          {PROFILE_COUNTRIES.map((country) => (
            <option key={country.value} value={country.value}>
              {country.label}
            </option>
          ))}
        </select>
        {errorFor("country") ? (
          <p className="text-sm text-destructive">{errorFor("country")}</p>
        ) : null}
      </div>

      <div className="sm:col-span-2 flex justify-end">
        <Button type="submit" disabled={isPending} isLoading={isPending} loadingText="Saving">
          Save details
        </Button>
      </div>
    </form>
  );
};

export default ProfileForm;
