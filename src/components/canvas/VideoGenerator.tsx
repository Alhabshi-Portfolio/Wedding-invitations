"use client";

import { useRef, useState } from "react";
import { drawInvitationTemplate } from "@/lib/canvasTemplates";
import type { TemplateType, GeneratedInvitation } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Video, Loader2, Download } from "lucide-react";

const VIDEO_DURATION = 5000; // 5 ثوانٍ
const FPS = 30;

interface VideoGeneratorProps {
  invitation: GeneratedInvitation;
  template: TemplateType;
}

export default function VideoGenerator({ invitation, template }: VideoGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"idle" | "generating" | "done" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function getAnimationFrame(
    ctx: CanvasRenderingContext2D,
    elapsed: number,
    total: number,
    baseImageData: ImageData
  ) {
    const t = Math.min(elapsed / total, 1);
    ctx.putImageData(baseImageData, 0, 0);

    // تأثير الإضاءة الذهبية المتدرجة
    const glowAlpha = Math.sin(t * Math.PI * 2) * 0.06 + 0.02;
    const radial = ctx.createRadialGradient(540, 540, 100, 540, 540, 700);
    radial.addColorStop(0, `rgba(201,168,76,${glowAlpha})`);
    radial.addColorStop(1, "transparent");
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, 1080, 1080);

    // fade-in للمحتوى (الثلث الأول)
    if (t < 0.3) {
      const fadeAlpha = 1 - t / 0.3;
      if (template === "classic-gold" || template === "andalusian") {
        ctx.fillStyle = `rgba(13,8,32,${fadeAlpha * 0.85})`;
      } else {
        ctx.fillStyle = `rgba(255,255,255,${fadeAlpha * 0.85})`;
      }
      ctx.fillRect(0, 0, 1080, 1080);
    }
  }

  async function generate() {
    if (!canvasRef.current) return;
    setState("generating");
    setProgress(0);
    setErrorMsg("");

    try {
      // ارسم الصورة الأساسية
      await drawInvitationTemplate(canvasRef.current, template, invitation, 1080);
      const ctx = canvasRef.current.getContext("2d")!;
      const baseImageData = ctx.getImageData(0, 0, 1080, 1080);

      // تحقق من دعم MediaRecorder
      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";

      const stream = canvasRef.current.captureStream(FPS);
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setState("done");
      };

      recorder.start(100);
      const startTime = performance.now();

      function animate() {
        const elapsed = performance.now() - startTime;
        setProgress(Math.min((elapsed / VIDEO_DURATION) * 100, 99));
        getAnimationFrame(ctx, elapsed, VIDEO_DURATION, baseImageData);

        if (elapsed < VIDEO_DURATION) {
          requestAnimationFrame(animate);
        } else {
          ctx.putImageData(baseImageData, 0, 0);
          recorder.stop();
          setProgress(100);
        }
      }

      requestAnimationFrame(animate);
    } catch (e) {
      console.error(e);
      setErrorMsg(e instanceof Error ? e.message : "المتصفح لا يدعم توليد الفيديو");
      setState("error");
    }
  }

  function downloadVideo() {
    if (!videoUrl) return;
    const a = document.createElement("a");
    a.href = videoUrl;
    a.download = `دعوة-${template}.webm`;
    a.click();
  }

  return (
    <div className="space-y-3">
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {state === "idle" && (
        <Button variant="secondary" onClick={generate} className="w-full gap-2">
          <Video className="w-4 h-4" />
          توليد مقطع فيديو (5 ثوانٍ)
        </Button>
      )}

      {state === "generating" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gold text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>جارٍ توليد الفيديو... {Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>
      )}

      {state === "done" && videoUrl && (
        <div className="space-y-3">
          <video
            src={videoUrl}
            controls
            loop
            className="w-full rounded-xl border border-white/10 max-h-64"
          />
          <Button onClick={downloadVideo} className="w-full gap-2">
            <Download className="w-4 h-4" />
            تحميل الفيديو (WebM)
          </Button>
        </div>
      )}

      {state === "error" && (
        <div className="rounded-xl bg-red-900/20 border border-red-500/30 p-4 text-red-400 text-sm text-center">
          {errorMsg || "المتصفح لا يدعم توليد الفيديو. استخدم Chrome أو Edge."}
        </div>
      )}
    </div>
  );
}
