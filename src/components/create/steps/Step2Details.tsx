"use client";

import { useFormContext } from "react-hook-form";
import type { FullFormValues } from "@/lib/schemas";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Field({ label, name, placeholder, type = "text" }: {
  label: string;
  name: keyof FullFormValues;
  placeholder?: string;
  type?: string;
}) {
  const { register } = useFormContext<FullFormValues>();
  return (
    <div className="space-y-1.5">
      <Label className="text-white/70 text-sm">{label}</Label>
      <Input
        type={type}
        placeholder={placeholder}
        className={type === "date" || type === "time" ? "text-left" : ""}
        dir={type === "date" || type === "time" ? "ltr" : "rtl"}
        {...register(name)}
      />
    </div>
  );
}

function GenderSelector() {
  const { register, watch } = useFormContext<FullFormValues>();
  const selected = watch("babyGender");
  return (
    <div className="space-y-1.5">
      <Label className="text-white/70 text-sm">جنس المولود</Label>
      <div className="grid grid-cols-2 gap-3">
        {[
          { val: "male", label: "ولد", icon: "👦" },
          { val: "female", label: "بنت", icon: "👧" },
        ].map((opt) => (
          <label key={opt.val} className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition-all
            ${selected === opt.val ? "border-gold/60 bg-gold/10 text-gold" : "border-white/10 bg-white/5 text-white/60 hover:border-white/20"}`}
          >
            <input type="radio" value={opt.val} {...register("babyGender")} className="sr-only" />
            <span className="text-xl">{opt.icon}</span>
            <span className="font-medium text-sm">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default function Step2Details() {
  const { watch } = useFormContext<FullFormValues>();
  const eventType = watch("eventType");

  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
          تفاصيل المناسبة
        </h2>
        <p className="text-white/40 text-sm">جميع الحقول اختيارية — أضف ما تريد تضمينه في الدعوة</p>
      </div>

      <div className="space-y-4">
        {(eventType === "wedding" || eventType === "engagement") && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label={eventType === "wedding" ? "اسم العريس" : "اسم الخطيب"} name="groomName" placeholder="مثال: أحمد بن عبدالله" />
              <Field label={eventType === "wedding" ? "اسم العروس" : "اسم الخطيبة"} name="brideName" placeholder="مثال: فاطمة بنت محمد" />
            </div>
            <Field label="اسم ولي الأمر (اختياري)" name="parentName" placeholder="مثال: عبدالله بن علي آل سعيد" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="تاريخ المناسبة" name="eventDate" type="date" />
              <Field label="وقت المناسبة" name="eventTime" type="time" />
            </div>
            <Field label="مكان الإقامة" name="venue" placeholder="مثال: قاعة الأندلس" />
            <Field label="المدينة" name="city" placeholder="مثال: الرياض" />
          </>
        )}

        {eventType === "newborn" && (
          <>
            <Field label="اسم الأب" name="fatherName" placeholder="مثال: محمد بن سالم" />
            <Field label="اسم المولود" name="babyName" placeholder="مثال: عبدالعزيز" />
            <GenderSelector />
          </>
        )}

        {eventType === "graduation" && (
          <>
            <Field label="اسم المتخرج" name="graduateName" placeholder="مثال: سالم بن محمد" />
            <Field label="التخصص أو الدرجة العلمية" name="specialization" placeholder="مثال: بكالوريوس إدارة الفعاليات" />
            <Field label="الجامعة" name="university" placeholder="مثال: جامعة الملك سعود" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="تاريخ الحفل (اختياري)" name="ceremonyDate" type="date" />
              <Field label="وقت الحفل (اختياري)" name="ceremonyTime" type="time" />
            </div>
            <Field label="مكان الحفل (اختياري)" name="ceremonyVenue" placeholder="مثال: قاعة الخريجين" />
          </>
        )}
      </div>
    </div>
  );
}
