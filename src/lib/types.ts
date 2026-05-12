export type EventType = "wedding" | "engagement" | "newborn" | "graduation";
export type ToneType = "formal" | "dialect";
export type TemplateType = "classic-gold" | "modern-white" | "andalusian" | "minimal";
export type OutputType = "image" | "video";

export interface WeddingFields {
  groomName?: string;
  brideName?: string;
  parentName?: string;
  eventDate?: string;
  eventTime?: string;
  venue?: string;
  city?: string;
}

export interface NewbornFields {
  babyName?: string;
  babyGender?: "male" | "female";
  fatherName?: string;
}

export interface GraduationFields {
  graduateName?: string;
  specialization?: string;
  university?: string;
  ceremonyDate?: string;
  ceremonyTime?: string;
  ceremonyVenue?: string;
}

export type EventDetails = WeddingFields | NewbornFields | GraduationFields;

export interface InvitationFormData {
  eventType: EventType;
  details: EventDetails;
  tone: ToneType;
  outputType: OutputType;
  template: TemplateType;
}

export interface GeneratedInvitation {
  mainText: string;
  subText: string;
  footer: string;
}

export interface StoredInvitation {
  id: string;
  formData: InvitationFormData;
  generated: GeneratedInvitation;
  createdAt: string;
}

export const EVENT_LABELS: Record<EventType, string> = {
  wedding: "زفاف",
  engagement: "خطوبة",
  newborn: "بشارة مولود",
  graduation: "تخرُّج",
};

export const EVENT_ICONS: Record<EventType, string> = {
  wedding: "💍",
  engagement: "💝",
  newborn: "👶",
  graduation: "🎓",
};

export const TEMPLATE_LABELS: Record<TemplateType, string> = {
  "classic-gold": "كلاسيكي ذهبي",
  "modern-white": "حديث أبيض",
  andalusian: "أندلسي زخرفي",
  minimal: "بسيط مينيمال",
};

export const TONE_LABELS: Record<ToneType, string> = {
  formal: "عربي فصيح",
  dialect: "سعودي عامي",
};
