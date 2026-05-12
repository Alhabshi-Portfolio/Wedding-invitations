"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import Link from "next/link";
import type { GeneratedInvitation } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default function SharedInvitationPage({ params }: Props) {
  const { id } = use(params);
  const [invitation, setInvitation] = useState<GeneratedInvitation | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`invitation_${id}`);
      if (!raw) { setNotFound(true); return; }
      const decoded = JSON.parse(decodeURIComponent(atob(raw)));
      setInvitation(decoded);
    } catch {
      setNotFound(true);
    }
  }, [id]);

  if (notFound) {
    return (
      <div className="min-h-screen bg-hero-radial flex items-center justify-center px-4" dir="rtl">
        <div className="text-center space-y-4">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="font-display text-2xl font-bold text-white">الدعوة غير موجودة</h1>
          <p className="text-white/40 text-sm">قد تكون الدعوة انتهت صلاحيتها أو الرابط غير صحيح</p>
          <Link href="/create">
            <Button className="mt-4 gap-2">
              <PlusCircle className="w-4 h-4" />
              أنشئ دعوتك الخاصة
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="min-h-screen bg-hero-radial flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-gold border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hero-radial flex items-center justify-center px-4 py-16" dir="rtl">
      <div className="w-full max-w-lg space-y-6 animate-fade-in-up">

        {/* شعار */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 text-gold text-sm mb-2">
            <span>💌</span>
            <span>مولِّد دعوات الأفراح</span>
          </div>
        </div>

        {/* بطاقة الدعوة */}
        <div className="relative rounded-3xl overflow-hidden">
          {/* خلفية */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#2A1050] to-[#1A0A2E]" />
          <div className="absolute inset-0 border border-gold/20 rounded-3xl pointer-events-none" />

          {/* المحتوى */}
          <div className="relative z-10 p-8 md:p-12 text-center font-display space-y-5">
            <div className="text-gold/60 text-sm tracking-widest">✦ ── ✦ ── ✦</div>

            <p className="text-white text-lg leading-loose whitespace-pre-line">
              {invitation.mainText}
            </p>

            {invitation.subText && (
              <>
                <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
                <p className="text-gold/80 text-sm leading-relaxed whitespace-pre-line">
                  {invitation.subText}
                </p>
              </>
            )}

            {invitation.footer && (
              <>
                <div className="h-px bg-white/5" />
                <p className="text-white/40 text-sm italic whitespace-pre-line">
                  {invitation.footer}
                </p>
              </>
            )}

            <div className="text-gold/60 text-sm tracking-widest">✦ ── ✦ ── ✦</div>
          </div>
        </div>

        {/* زر الإنشاء */}
        <div className="text-center">
          <Link href="/create">
            <Button variant="outline" className="gap-2">
              <PlusCircle className="w-4 h-4" />
              أنشئ دعوتك المجانية
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
