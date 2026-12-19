import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { z } from "zod";
import sharp from "sharp";

import { db } from "@/db";
import { getEditableConfiguration } from "@/lib/configuration";
import { RATE_LIMITS, clientIpFrom, rateLimit } from "@/lib/rate-limit";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .input(z.object({ configId: z.string().min(1).max(64).optional() }))
    .middleware(async ({ input, req }) => {
      // Uploads are open to signed-out visitors (the designer works before login), so cap them
      // per IP to stop storage being filled by a script.
      if (!rateLimit(`upload:${clientIpFrom(req.headers)}`, RATE_LIMITS.upload)) {
        throw new UploadThingError("Too many uploads. Please wait a few minutes and try again.");
      }

      // The second upload replaces a design's cropped image: refuse it for a design that does not
      // exist or has already been paid for.
      if (input.configId) {
        const editable = await getEditableConfiguration(input.configId);
        if (!editable.ok) {
          throw new UploadThingError("This design can no longer be changed.");
        }
      }

      return { input };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      const { configId } = metadata.input;

      const res = await fetch(file.ufsUrl);
      const buffer = await res.arrayBuffer();

      const imgMetadata = await sharp(buffer).metadata();
      const { width, height } = imgMetadata;

      if (!configId) {
        const configuration = await db.configuration.create({
          data: {
            imageUrl: file.ufsUrl,
            height: height || 500,
            width: width || 500,
          },
        });

        return { configId: configuration.id };
      } else {
        const updatedConfiguration = await db.configuration.update({
          where: {
            id: configId,
          },
          data: {
            croppedImageUrl: file.ufsUrl,
          },
        });

        return { configId: updatedConfiguration.id };
      }
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
