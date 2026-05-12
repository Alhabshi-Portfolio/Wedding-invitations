"use client";

import { useEffect, useRef, useState } from "react";
import { drawInvitationTemplate, exportCanvasAsImage } from "@/lib/canvasTemplates";
import type { TemplateType } from "@/lib/types";
import type { GeneratedInvitation } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface InvitationCanvasProps {
  invitation: GeneratedInvitation;
  template: TemplateType;
  previewSize?: number;
}

export default function InvitationCanvas({
  invitation,
  template,
  previewSize = 540,
}: InvitationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exportRef = useRef<HTMLCanvasElement>(null);
  const [rendering, setRendering] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    setRendering(true);
    drawInvitationTemplate(canvasRef.current, template, invitation, previewSize)
      .then(() => setRendering(false))
      .catch(console.error);
  }, [invitation, template, previewSize]);

  async function handleDownload() {
    if (!exportRef.current) return;
    setDownloading(true);
    try {
      await drawInvitationTemplate(exportRef.current, template, invitation, 1080);
      await exportCanvasAsImage(exportRef.current, `دعوة-${template}.jpg`);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* معاينة */}
      <div className="relative rounded-2xl overflow-hidden shadow-card-hover border border-white/10"
        style={{ width: previewSize, height: previewSize, maxWidth: "100%" }}
      >
        {rendering && (
          <div className="absolute inset-0 flex items-center justify-center bg-stone-900 z-10">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
          </div>
        )}
        <canvas
          ref={canvasRef}
          style={{ width: "100%", height: "100%", display: rendering ? "none" : "block" }}
        />
      </div>

      {/* كانفاس مخفي للتصدير بجودة عالية */}
      <canvas ref={exportRef} style={{ display: "none" }} />

      {/* زر التحميل */}
      <Button onClick={handleDownload} disabled={downloading || rendering} className="gap-2">
        {downloading ? (
          <><Loader2 className="w-4 h-4 animate-spin" />جارٍ التصدير...</>
        ) : (
          <><Download className="w-4 h-4" />تحميل الصورة (JPG)</>
        )}
      </Button>
    </div>
  );
}
