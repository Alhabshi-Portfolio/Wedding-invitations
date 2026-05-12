"use client";

import { useFormContext } from "react-hook-form";
import type { FullFormValues } from "@/lib/schemas";
import { EVENT_LABELS, TEMPLATE_LABELS, TONE_LABELS, EVENT_ICONS } from "@/lib/types";

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between py-2.5 border-b border-white/5 last:border-0">
      <span className="text-white/40 text-sm">{label}</span>
      <span className="text-white text-sm font-medium text-left max-w-[60%] text-right">{value}</span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/3 p-4">
      <h3 className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">{title}</h3>
      {children}
    </div>
  );
}

export default function Step4Review() {
  const { watch } = useFormContext<FullFormValues>();
  const v = watch();

  const formatDate = (d?: string) => {
    if (!d) return undefined;
    try {
      return new Date(d).toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });
    } catch { return d; }
  };

  const formatTime = (t?: string) => {
    if (!t) return undefined;
    const [h, m] = t.split(":");
    const hour = parseInt(h);
    const period = hour >= 12 ? "مساءً" : "صباحاً";
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${period}`;
  };

  return (
    <div className="animate-fade-in-up space-y-4">
      <div className="text-center mb-6">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
          مراجعة البيانات
        </h2>
        <p className="text-white/40 text-sm">تحقق من المعلومات قبل توليد الدعوة</p>
      </div>

      {/* نوع المناسبة */}
      <div className="flex items-center gap-3 glass-gold rounded-xl p-4">
        <span className="text-3xl">{EVENT_ICONS[v.eventType]}</span>
        <div>
          <div className="text-gold font-semibold">{EVENT_LABELS[v.eventType]}</div>
          <div className="text-white/40 text-xs">نوع المناسبة</div>
        </div>
      </div>

      {/* التفاصيل */}
      <Section title="تفاصيل المناسبة">
        {(v.eventType === "wedding" || v.eventType === "engagement") && (
          <>
            <Row label="اسم العريس / الخطيب" value={v.groomName} />
            <Row label="اسم العروس / الخطيبة" value={v.brideName} />
            <Row label="ولي الأمر" value={v.parentName} />
            <Row label="التاريخ" value={formatDate(v.eventDate)} />
            <Row label="الوقت" value={formatTime(v.eventTime)} />
            <Row label="المكان" value={v.venue} />
            <Row label="المدينة" value={v.city} />
          </>
        )}
        {v.eventType === "newborn" && (
          <>
            <Row label="اسم الأب" value={v.fatherName} />
            <Row label="اسم المولود" value={v.babyName} />
            <Row label="الجنس" value={v.babyGender === "male" ? "ولد" : v.babyGender === "female" ? "بنت" : undefined} />
          </>
        )}
        {v.eventType === "graduation" && (
          <>
            <Row label="المتخرج" value={v.graduateName} />
            <Row label="التخصص" value={v.specialization} />
            <Row label="الجامعة" value={v.university} />
            <Row label="التاريخ" value={formatDate(v.ceremonyDate)} />
            <Row label="الوقت" value={formatTime(v.ceremonyTime)} />
            <Row label="المكان" value={v.ceremonyVenue} />
          </>
        )}
        {!v.groomName && !v.brideName && !v.babyName && !v.graduateName && !v.fatherName && (
          <p className="text-white/30 text-sm text-center py-2">لم تُدخل أي تفاصيل</p>
        )}
      </Section>

      {/* الأسلوب */}
      <Section title="الأسلوب والقالب">
        <Row label="اللهجة" value={TONE_LABELS[v.tone]} />
        <Row label="نوع المخرج" value={v.outputType === "image" ? "صورة ثابتة" : "مقطع فيديو"} />
        <Row label="القالب البصري" value={TEMPLATE_LABELS[v.template]} />
      </Section>

      <div className="glass-gold rounded-xl p-4 text-center">
        <p className="text-gold/80 text-sm">
          ✦ بعد الضغط على &quot;ولِّد الدعوة&quot; سيتولى الذكاء الاصطناعي صياغة نص دعوتك ✦
        </p>
      </div>
    </div>
  );
}
