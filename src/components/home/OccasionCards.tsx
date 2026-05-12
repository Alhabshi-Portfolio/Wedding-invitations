"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { EventType } from "@/lib/types";

const occasions: {
  type: EventType;
  icon: string;
  title: string;
  desc: string;
  gradient: string;
  border: string;
  sample: string;
}[] = [
  {
    type: "wedding",
    icon: "💍",
    title: "زفاف",
    desc: "دعوة أنيقة لحفل زفافك تجمع اسمي العروسين وتفاصيل الحفل",
    gradient: "from-rose-900/30 to-purple-900/20",
    border: "border-rose-500/20 hover:border-rose-500/40",
    sample: "يسعدنا دعوتكم لحضور حفل زفاف...",
  },
  {
    type: "engagement",
    icon: "💝",
    title: "خطوبة",
    desc: "أعلن خطوبتك بدعوة رومانسية فاخرة تليق بهذه اللحظة",
    gradient: "from-pink-900/30 to-red-900/20",
    border: "border-pink-500/20 hover:border-pink-500/40",
    sample: "بقلب مفعم بالفرح نُعلن خطوبة...",
  },
  {
    type: "newborn",
    icon: "👶",
    title: "بشارة مولود",
    desc: "شارك فرحة قدوم المولود الجديد مع أهلك وأحبائك",
    gradient: "from-sky-900/30 to-teal-900/20",
    border: "border-sky-500/20 hover:border-sky-500/40",
    sample: "الحمد لله على نعمة المولود...",
  },
  {
    type: "graduation",
    icon: "🎓",
    title: "تخرُّج",
    desc: "احتفل بإنجازك الأكاديمي بدعوة تعكس فخر هذا اليوم",
    gradient: "from-amber-900/30 to-yellow-900/20",
    border: "border-amber-500/20 hover:border-amber-500/40",
    sample: "بقلب ممتلئ بالفخر يدعوكم...",
  },
];

export default function OccasionCards() {
  return (
    <section id="occasions" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* العنوان */}
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            المناسبات المدعومة
          </h2>
          <p className="text-white/40 text-base max-w-md mx-auto">
            اختر نوع مناسبتك وسيتكيف النظام لتوليد دعوة مخصصة لها
          </p>
          <div className="mt-5 h-px max-w-xs mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </div>

        {/* البطاقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {occasions.map((occ) => (
            <Link
              key={occ.type}
              href={`/create?type=${occ.type}`}
              className={`group relative rounded-2xl border bg-gradient-to-br ${occ.gradient} ${occ.border} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover cursor-pointer`}
            >
              {/* الأيقونة */}
              <div className="text-5xl mb-5 block">{occ.icon}</div>

              {/* العنوان */}
              <h3 className="font-display text-xl font-bold text-white mb-2">{occ.title}</h3>

              {/* الوصف */}
              <p className="text-white/50 text-sm leading-relaxed mb-4">{occ.desc}</p>

              {/* مثال على الدعوة */}
              <p className="text-white/30 text-xs italic border-t border-white/5 pt-3 mb-4">
                &quot;{occ.sample}&quot;
              </p>

              {/* سهم */}
              <div className="flex items-center gap-1.5 text-gold/60 text-sm group-hover:text-gold transition-colors">
                <span>إنشاء دعوة</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </div>

              {/* تأثير اللمعان */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 70%)" }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
