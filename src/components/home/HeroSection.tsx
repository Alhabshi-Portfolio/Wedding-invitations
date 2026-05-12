"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* خلفية */}
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-purple-900/20 rounded-full blur-[80px]" />
      </div>

      {/* نجوم */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-gold/60 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `scale(${1 + Math.random() * 2})`,
              opacity: 0.3 + Math.random() * 0.7,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in-up">
        {/* شارة */}
        <div className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 text-gold text-sm mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>مدعوم بالذكاء الاصطناعي</span>
        </div>

        {/* العنوان */}
        <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
          <span className="text-white">دعوتك</span>
          <br />
          <span className="text-gold-gradient shimmer-text">تستحق الفخامة</span>
        </h1>

        <p className="text-white/50 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
          أنشئ دعوات مناسباتك بأسلوب فاخر في ثوانٍ.
          زفاف، خطوبة، بشارة مولود، أو تخرُّج — دعوتك جاهزة للمشاركة.
        </p>

        {/* الأزرار */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/create">
            <Button size="xl" className="w-full sm:w-auto group">
              ابدأ الآن مجاناً
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="#occasions">
            <Button variant="outline" size="xl" className="w-full sm:w-auto">
              استعرض المناسبات
            </Button>
          </Link>
        </div>

        {/* إحصائيات */}
        <div className="mt-16 flex items-center justify-center gap-8 text-center">
          {[
            { num: "٤", label: "أنواع مناسبات" },
            { num: "٤", label: "قوالب بصرية" },
            { num: "٢", label: "أسلوب كتابة" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold text-gold font-display">{stat.num}</div>
              <div className="text-white/40 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* سهم التمرير */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent mx-auto" />
      </div>
    </section>
  );
}
