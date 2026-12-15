import { type ClassValue, clsx } from "clsx";
import { Metadata } from "next";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (price: number) => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  });

  return formatter.format(price);
};

export function constructMetadata({
  title = "PrintMyCase - custom high-quality phone cases",
  description = "Create custom high-quality phone cases in seconds",
  image = "/thumbnail.png",
  icons = "/logo-2.png",
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
} = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    icons,
    metadataBase: new URL("https://print-my-case.vercel.app/"),
  };
}

// Matches the "Delivery usually takes 4-5 days" promise in the order confirmation email.
export const DELIVERY_DAYS = { min: 4, max: 5 } as const;

export const getEstimatedDelivery = (orderDate: Date) => {
  const addDays = (days: number) => {
    const date = new Date(orderDate);
    date.setDate(date.getDate() + days);
    return date;
  };

  return {
    earliest: addDays(DELIVERY_DAYS.min),
    latest: addDays(DELIVERY_DAYS.max),
  };
};
