import { z } from "zod";

export const step1Schema = z.object({
  eventType: z.enum(["wedding", "engagement", "newborn", "graduation"], {
    required_error: "الرجاء اختيار نوع المناسبة",
  }),
});

export const weddingDetailsSchema = z.object({
  groomName: z.string().optional(),
  brideName: z.string().optional(),
  parentName: z.string().optional(),
  eventDate: z.string().optional(),
  eventTime: z.string().optional(),
  venue: z.string().optional(),
  city: z.string().optional(),
});

export const newbornDetailsSchema = z.object({
  babyName: z.string().optional(),
  babyGender: z.enum(["male", "female"]).optional(),
  fatherName: z.string().optional(),
});

export const graduationDetailsSchema = z.object({
  graduateName: z.string().optional(),
  specialization: z.string().optional(),
  university: z.string().optional(),
  ceremonyDate: z.string().optional(),
  ceremonyTime: z.string().optional(),
  ceremonyVenue: z.string().optional(),
});

export const step3Schema = z.object({
  tone: z.enum(["formal", "dialect"]),
  outputType: z.enum(["image", "video"]),
  template: z.enum(["classic-gold", "modern-white", "andalusian", "minimal"]),
});

export const fullFormSchema = z.object({
  eventType: z.enum(["wedding", "engagement", "newborn", "graduation"]),
  groomName: z.string().optional(),
  brideName: z.string().optional(),
  parentName: z.string().optional(),
  eventDate: z.string().optional(),
  eventTime: z.string().optional(),
  venue: z.string().optional(),
  city: z.string().optional(),
  babyName: z.string().optional(),
  babyGender: z.enum(["male", "female"]).optional(),
  fatherName: z.string().optional(),
  graduateName: z.string().optional(),
  specialization: z.string().optional(),
  university: z.string().optional(),
  ceremonyDate: z.string().optional(),
  ceremonyTime: z.string().optional(),
  ceremonyVenue: z.string().optional(),
  tone: z.enum(["formal", "dialect"]).default("formal"),
  outputType: z.enum(["image", "video"]).default("image"),
  template: z.enum(["classic-gold", "modern-white", "andalusian", "minimal"]).default("classic-gold"),
});

export type FullFormValues = z.infer<typeof fullFormSchema>;
