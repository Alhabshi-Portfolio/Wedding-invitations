"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import InvitationCanvas from "@/components/canvas/InvitationCanvas";
import VideoGenerator from "@/components/canvas/VideoGenerator";
import ShareButtons from "@/components/result/ShareButtons";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useInvitationStore } from "@/lib/store";
import { EVENT_LABELS, EVENT_ICONS, TEMPLATE_LABELS, TONE_LABELS } from "@/lib/types";
import type { FullFormValues } from "@/lib/schemas";
import type { GeneratedInvitation } from "@/lib/types";
import { PlusCircle, Edit3, ExternalLink } from "lucide-react";

function InvitationTextCard({ invitation }: { invitation: GeneratedInvitation }) {
  return (
    <div className="rounded-2xl glass border border-white/8 p-6 space-y-4 font-display text-center" dir="rtl">
      <p className="text-white leading-loose text-base whitespace-pre-line">{invitation.mainText}</p>
      {invitation.subText && (
        <>
          <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <p className="text-gold/80 text-sm leading-relaxed whitespace-pre-line">{invitation.subText}</p>
        </>
      )}
      {invitation.footer && (
        <>
          <div className="h-px bg-white/5" />
          <p className="text-white/40 text-sm italic whitespace-pre-line">{invitation.footer}</p>
        </>
      )}
    </div>
  );
}

function SkeletonResult() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-[500px] w-full rounded-2xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-10 w-3/4 rounded-xl mx-auto" />
    </div>
  );
}

export default function ResultPage() {
  const router = useRouter();
  const { formData, generated, loadFromStorage } = useInvitationStore();
  const [data, setData] = useState<{ form: Partial<FullFormValues>; inv: GeneratedInvitation } | null>(null);
  const [shareId, setShareId] = useState<string>("");

  useEffect(() => {
    const stored = loadFromStorage();
    if (!stored?.generated) {
      router.replace("/create");
      return;
    }

    const form = stored.formData as Partial<FullFormValues>;
    const inv = stored.generated;
    setData({ form, inv });

    // توليد ID فريد للمشاركة
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    setShareId(id);

    // حفظ للرابط القابل للمشاركة
    try {
      const payload = btoa(encodeURIComponent(JSON.stringify({ mainText: inv.mainText, subText: inv.subText, footer: inv.footer })));
      localStorage.setItem(`invitation_${id}`, payload);
    } catch {}
  }, [loadFromStorage, router]);

  if (!data) return (
    <div className="min-h-screen bg-hero-radial">
      <Header />
      <main className="pt-28 pb-16 px-4 max-w-2xl mx-auto">
        <SkeletonResult />
      </main>
    </div>
  );

  const { form, inv } = data;
  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/invitation/${shareId}`
    : "";
  const fullText = [inv.mainText, inv.subText, inv.footer].filter(Boolean).join("\n\n");

  return (
    <div className="min-h-screen bg-hero-radial">
      <Header />
      <main className="pt-28 pb-16 px-4 max-w-2xl mx-auto" dir="rtl">

        {/* الترويسة */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center gap-2 mb-3 flex-wrap">
            {form.eventType && (
              <Badge>{EVENT_ICONS[form.eventType]} {EVENT_LABELS[form.eventType]}</Badge>
            )}
            {form.tone && <Badge variant="secondary">{TONE_LABELS[form.tone]}</Badge>}
            {form.template && <Badge variant="outline">{TEMPLATE_LABELS[form.template]}</Badge>}
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-1">
            دعوتك جاهزة ✨
          </h1>
          <p className="text-white/40 text-sm">احفظها أو شاركها مباشرة</p>
        </div>

        <div className="space-y-6 animate-fade-in-up">

          {/* الصورة أو الفيديو حسب اختيار المستخدم */}
          {form.template && (
            form.outputType === "video" ? (
              <div className="glass rounded-2xl p-4 border border-white/8">
                <h2 className="text-gold text-sm font-semibold mb-4 text-center">معاينة وتحميل الفيديو</h2>
                <VideoGenerator invitation={inv} template={form.template} />
              </div>
            ) : (
              <div className="flex justify-center">
                <InvitationCanvas
                  invitation={inv}
                  template={form.template}
                  previewSize={480}
                />
              </div>
            )
          )}

          {/* نص الدعوة */}
          <div>
            <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3 text-center">
              نص الدعوة
            </h2>
            <InvitationTextCard invitation={inv} />
          </div>

          {/* أزرار المشاركة */}
          <ShareButtons text={fullText} shareUrl={shareUrl} />

          {/* رابط المشاركة */}
          {shareId && (
            <div className="glass-gold rounded-xl p-4 text-center space-y-2">
              <p className="text-gold/70 text-xs">رابط مشاركة الدعوة</p>
              <Link
                href={`/invitation/${shareId}`}
                target="_blank"
                className="text-gold text-sm hover:underline flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {typeof window !== "undefined" ? `${window.location.host}/invitation/${shareId}` : ""}
              </Link>
            </div>
          )}

          {/* أزرار الإجراءات */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link href="/create">
              <Button variant="secondary" className="w-full gap-2">
                <Edit3 className="w-4 h-4" />
                تعديل الدعوة
              </Button>
            </Link>
            <Link href="/create">
              <Button variant="outline" className="w-full gap-2" onClick={() => {}}>
                <PlusCircle className="w-4 h-4" />
                دعوة جديدة
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
