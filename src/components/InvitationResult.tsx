"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, RefreshCcw } from "lucide-react";

interface InvitationResultProps {
  text: string;
  onReset: () => void;
}

export default function InvitationResult({ text, onReset }: InvitationResultProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  const lines = text.split("\n");

  return (
    <div className="w-full animate-slide-up" dir="rtl">
      <Card className="relative overflow-hidden border-gold-600/40">
        {/* خلفية زخرفية */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold-500/5 rounded-full translate-y-16 -translate-x-16" />
        </div>

        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-gold-400">نص الدعوة</CardTitle>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onReset}
                className="text-stone-400 hover:text-stone-200 gap-1.5 text-xs"
              >
                <RefreshCcw className="w-3.5 h-3.5" />
                إنشاء جديد
              </Button>
              <Button
                variant={copied ? "secondary" : "outline"}
                size="sm"
                onClick={handleCopy}
                className={`gap-1.5 text-xs transition-all ${
                  copied ? "text-green-400 border-green-600/50 bg-green-900/20" : ""
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ الدعوة
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10">
          {/* بطاقة الدعوة */}
          <div className="rounded-xl bg-gradient-to-b from-stone-800/80 to-stone-900/80 border border-stone-700/50 p-6 md:p-8">
            <div className="text-center space-y-1.5 font-arabic">
              {lines.map((line, i) => {
                if (!line.trim()) {
                  return <div key={i} className="h-2" />;
                }

                // البسملة
                if (line.includes("بِسْمِ اللهِ")) {
                  return (
                    <p key={i} className="text-gold-300 text-base font-semibold mb-3">
                      {line}
                    </p>
                  );
                }

                // الزخارف ✦
                if (line.startsWith("✦")) {
                  return (
                    <p key={i} className="text-gold-500/70 text-sm tracking-widest my-2">
                      {line}
                    </p>
                  );
                }

                // اسم صاحب المناسبة (محاط بـ ✦)
                if (line.startsWith("✦") || (line.includes("✦") && line.length < 50)) {
                  return (
                    <p key={i} className="text-gold-300 text-xl font-bold my-2 tracking-wide">
                      {line}
                    </p>
                  );
                }

                // أسطر التاريخ والمكان (تبدأ بـ "يوم" أو "في" أو "بقاعة" أو "وذلك")
                if (
                  line.startsWith("يوم") ||
                  line.startsWith("في ") ||
                  line.startsWith("بقاعة") ||
                  line.startsWith("وذلك")
                ) {
                  return (
                    <p key={i} className="text-stone-200 text-sm leading-relaxed">
                      {line}
                    </p>
                  );
                }

                // الأسطر الختامية (الدعاء والتقاطير)
                if (
                  line.startsWith("نسأل") ||
                  line.startsWith("يسعدنا") ||
                  line.startsWith("نورونا") ||
                  line.startsWith("حضوركم") ||
                  line.startsWith("ويُكمل") ||
                  line.startsWith("ويُتمَّ") ||
                  line.startsWith("الله يبارك") ||
                  line.startsWith("ما تكتمل") ||
                  line.startsWith("فرحتنا")
                ) {
                  return (
                    <p key={i} className="text-stone-400 text-sm italic leading-relaxed mt-1">
                      {line}
                    </p>
                  );
                }

                // الأسطر الرئيسية الأخرى
                return (
                  <p key={i} className="text-stone-100 text-base leading-loose">
                    {line}
                  </p>
                );
              })}
            </div>
          </div>

          {/* تلميح */}
          <p className="text-center text-stone-500 text-xs mt-4">
            انسخ النص وشاركه عبر واتساب أو أي تطبيق مراسلة
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
