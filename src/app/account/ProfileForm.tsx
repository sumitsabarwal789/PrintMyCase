"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { Pencil } from "lucide-react";
import { useActionState, useState } from "react";
import {
  updateProfile,
  type ProfileField,
  type ProfileState,
} from "./actions";
import { PROFILE_COUNTRIES } from "./profile-options";

export type ProfileValues = Record<ProfileField, string>;

const inputClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive disabled:cursor-default disabled:border-transparent disabled:bg-muted disabled:text-foreground disabled:shadow-none";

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

type FieldsProps = {
  defaults: ProfileValues;
  editing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSaved: () => void;
  canCancel: boolean;
};

// Remounted (via key) on cancel, which restores the saved values and clears errors.
const ProfileFields = ({
  defaults,
  editing,
  onEdit,
  onCancel,
  onSaved,
  canCancel,
}: FieldsProps) => {
  const { toast } = useToast();
  const [state, formAction, isPending] = useActionState<ProfileState, FormData>(
    async (prev, formData) => {
      const result = await updateProfile(prev, formData);
      if (result.status === "success") {
        toast({
          title: "Details saved",
          description: "Your profile is up to date.",
        });
        onSaved();
      } else if (!result.errors) {
        toast({
          title: "Something went wrong",
          description: "There was an error on our end. Please try again.",
          variant: "destructive",
        });
      }
      return result;
    },
    { status: "idle" }
  );

  const errorFor = (name: ProfileField) =>
    editing ? state.errors?.[name] : undefined;

  return (
    <form action={formAction} noValidate>
      <fieldset
        disabled={!editing || isPending}
        className="grid gap-4 sm:grid-cols-2"
      >
        <legend className="sr-only">Contact and address</legend>
        {FIELDS.map((field) => {
          const error = errorFor(field.name);
          const id = `profile-${field.name}`;
          return (
            <div
              key={field.name}
              className={cn("grid gap-2", field.wide && "sm:col-span-2")}
            >
              <Label htmlFor={id}>{field.label}</Label>
              <input
                id={id}
                name={field.name}
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                placeholder={editing ? field.placeholder : "Not added"}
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
            className={cn(inputClass, "disabled:appearance-none")}
          >
            <option value="">{editing ? "Select a country" : "Not added"}</option>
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
      </fieldset>

      <div className="mt-6 flex justify-end gap-3">
        {editing ? (
          <>
            {canCancel ? (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isPending}
              >
                Cancel
              </Button>
            ) : null}
            <Button
              type="submit"
              disabled={isPending}
              isLoading={isPending}
              loadingText="Saving"
            >
              Save details
            </Button>
          </>
        ) : (
          <Button type="button" variant="outline" onClick={onEdit} className="gap-1.5">
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
        )}
      </div>
    </form>
  );
};

const ProfileForm = ({
  defaults,
  hasSavedDetails,
}: {
  defaults: ProfileValues;
  hasSavedDetails: boolean;
}) => {
  // Nothing saved yet: open straight in edit mode so the form can be filled in.
  const [editing, setEditing] = useState(!hasSavedDetails);
  const [resetKey, setResetKey] = useState(0);

  return (
    <ProfileFields
      key={resetKey}
      defaults={defaults}
      editing={editing}
      onEdit={() => setEditing(true)}
      onSaved={() => setEditing(false)}
      canCancel={hasSavedDetails}
      onCancel={() => {
        setResetKey((k) => k + 1);
        setEditing(false);
      }}
    />
  );
};

export default ProfileForm;
