import { z } from "zod";

export const RatingSchema = z.enum(["charm", "cool", "sharp", "tough", "weird"]);
export type Rating = z.infer<typeof RatingSchema>;

export const RatingsSchema = z.object({
  charm: z.number().int(),
  cool: z.number().int(),
  sharp: z.number().int(),
  tough: z.number().int(),
  weird: z.number().int()
});
export type Ratings = z.infer<typeof RatingsSchema>;

// guid(), not uuid(): accepts any 8-4-4-4-12 hex id, which is what zod 3's
// uuid() allowed. zod 4's uuid() also checks the RFC 9562 version and variant
// bits and would reject ids already stored or written into content packs.
export const UuidSchema = z.guid();

export const DefIdSchema = z.string().min(1).max(100);

export const UserIdSchema = z.string().min(1).max(100);
