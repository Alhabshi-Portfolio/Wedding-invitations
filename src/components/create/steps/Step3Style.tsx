"use client";

import { useFormContext } from "react-hook-form";
import type { FullFormValues } from "@/lib/schemas";
import type { ToneType, OutputType, TemplateType } from "@/lib/types";

function ChoiceGrid<T extends string>({
  title,
  name,
  options,
}: {
  title: string;
  name: keyof FullFormValues;
  options: { value: T; icon: string; label: string; desc?: string }[];
}) {
  const { setValue, watch } = useFormContext<FullFormValues>();
  const selected = watch(name) as T;

  return (
    <div className="space-y-3">
      <h3 className="text-white/70 text-sm font-medium">{title}</h3>
      <div className={`grid gap-3 ${options.length === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setValue(name, opt.value as never, { shouldValidate: true })}
            className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all duration-200 cursor-pointer
              ${selected === opt.value
                ? "border-gold/60 bg-gold/10 shadow-gold-sm"
                : "border-white/10 bg-white/3 hover:border-white/20 hover:bg-white/6"
              }`}
          >
            <span className="text-2xl">{opt.icon}</span>
            <span className={`font-semibold text-sm ${selected === opt.value ? "text-gold" : "text-white/80"}`}>
              {opt.label}
            </span>
            {opt.desc && (
              <span className={`text-xs ${selected === opt.value ? "text-gold/60" : "text-white/30"}`}>
                {opt.desc}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Step3Style() {
  return (
    <div className="animate-fade-in-up space-y-8">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
          أسلوب الدعوة
        </h2>
        <p className="text-white/40 text-sm">اختر اللهجة والقالب وصيغة المخرج</p>
      </div>

      <ChoiceGrid<ToneType>
        title="لهجة الكتابة"
        name="tone"
        options={[
          { value: "formal",  icon: "📜", label: "عربي فصيح",   desc: "أسلوب بلاغي راقٍ" },
          { value: "dialect", icon: "🤝", label: "سعودي عامي",  desc: "دافئ وقريب" },
        ]}
      />

      <ChoiceGrid<OutputType>
        title="نوع المخرج"
        name="outputType"
        options={[
          { value: "image", icon: "🖼️", label: "صورة ثابتة",   desc: "JPG / PNG" },
          { value: "video", icon: "🎬", label: "مقطع قصير",    desc: "3–6 ثوانٍ" },
        ]}
      />

      <ChoiceGrid<TemplateType>
        title="القالب البصري"
        name="template"
        options={[
          { value: "classic-gold", icon: "✨", label: "كلاسيكي ذهبي",  desc: "فخامة كلاسيكية" },
          { value: "modern-white", icon: "🤍", label: "حديث أبيض",     desc: "نظيف وعصري" },
          { value: "andalusian",   icon: "🌿", label: "أندلسي زخرفي",  desc: "إسلامي أصيل" },
          { value: "minimal",      icon: "◻️", label: "بسيط مينيمال",  desc: "أناقة الصمت" },
        ]}
      />
    </div>
  );
}
