"use client";

import { useFormContext } from "react-hook-form";
import type { FullFormValues } from "@/lib/schemas";
import type { EventType } from "@/lib/types";

const EVENTS: { type: EventType; icon: string; title: string; desc: string; color: string }[] = [
  { type: "wedding",    icon: "💍", title: "زفاف",          desc: "احتفالية الزواج المبارك",       color: "hover:border-rose-500/50 data-[selected=true]:border-rose-500/70 data-[selected=true]:bg-rose-900/20" },
  { type: "engagement", icon: "💝", title: "خطوبة",         desc: "إعلان ميثاق الحب",              color: "hover:border-pink-500/50 data-[selected=true]:border-pink-500/70 data-[selected=true]:bg-pink-900/20" },
  { type: "newborn",    icon: "👶", title: "بشارة مولود",   desc: "فرحة قدوم الصغير",             color: "hover:border-sky-500/50 data-[selected=true]:border-sky-500/70 data-[selected=true]:bg-sky-900/20" },
  { type: "graduation", icon: "🎓", title: "تخرُّج",         desc: "إنجاز يستحق الاحتفاء",         color: "hover:border-amber-500/50 data-[selected=true]:border-amber-500/70 data-[selected=true]:bg-amber-900/20" },
];

interface Step1Props {
  onNext: () => void;
}

export default function Step1EventType({ onNext }: Step1Props) {
  const { setValue, watch } = useFormContext<FullFormValues>();
  const selected = watch("eventType");

  function choose(type: EventType) {
    setValue("eventType", type, { shouldValidate: true });
    setTimeout(onNext, 200);
  }

  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
          ما نوع مناسبتك؟
        </h2>
        <p className="text-white/40 text-sm">اختر نوع المناسبة وسيتكيف النموذج تلقائياً</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {EVENTS.map((ev) => (
          <button
            key={ev.type}
            type="button"
            data-selected={selected === ev.type}
            onClick={() => choose(ev.type)}
            className={`group relative rounded-2xl border border-white/10 bg-white/3 p-6 text-right transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-card ${ev.color}`}
          >
            <div className="text-5xl mb-4">{ev.icon}</div>
            <h3 className="font-display text-xl font-bold text-white mb-1">{ev.title}</h3>
            <p className="text-white/40 text-sm">{ev.desc}</p>

            {selected === ev.type && (
              <div className="absolute top-3 left-3 w-6 h-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <svg className="w-3 h-3 text-[#1A0A2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
