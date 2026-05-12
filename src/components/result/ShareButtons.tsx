"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, Share2, MessageCircle, Twitter } from "lucide-react";

interface ShareButtonsProps {
  text: string;
  shareUrl: string;
}

export default function ShareButtons({ text, shareUrl }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  async function copyText() {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); document.body.removeChild(t); }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function shareWhatsApp() {
    const msg = encodeURIComponent(`${text}\n\n💌 أنشئ دعوتك: ${shareUrl}`);
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  }

  function shareTwitter() {
    const tweet = encodeURIComponent(`دعوتي الرقمية 💌\n\n${shareUrl}`);
    window.open(`https://twitter.com/intent/tweet?text=${tweet}`, "_blank");
  }

  async function shareNative() {
    if (!navigator.share) { copyText(); return; }
    try {
      await navigator.share({ title: "دعوتي", text, url: shareUrl });
    } catch {}
  }

  return (
    <div className="space-y-3">
      <h3 className="text-white/50 text-xs font-semibold uppercase tracking-widest text-center">
        مشاركة الدعوة
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {/* نسخ النص */}
        <Button
          variant={copied ? "secondary" : "outline"}
          onClick={copyText}
          className={`gap-2 ${copied ? "text-green-400 border-green-600/40" : ""}`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "تم النسخ" : "نسخ النص"}
        </Button>

        {/* مشاركة واتساب */}
        <Button
          variant="outline"
          onClick={shareWhatsApp}
          className="gap-2 border-green-600/40 text-green-400 hover:bg-green-900/20"
        >
          <MessageCircle className="w-4 h-4" />
          واتساب
        </Button>

        {/* تويتر / X */}
        <Button
          variant="outline"
          onClick={shareTwitter}
          className="gap-2 border-sky-500/40 text-sky-400 hover:bg-sky-900/20"
        >
          <Twitter className="w-4 h-4" />
          تويتر / X
        </Button>

        {/* مشاركة عامة */}
        <Button variant="outline" onClick={shareNative} className="gap-2">
          <Share2 className="w-4 h-4" />
          مشاركة
        </Button>
      </div>
    </div>
  );
}
