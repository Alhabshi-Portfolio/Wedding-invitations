import type { GeneratedInvitation, TemplateType } from "./types";

const SIZE = 1080;

async function waitForFonts() {
  if (typeof document === "undefined") return;
  await document.fonts.ready;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawTextBlock(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "center";
  const paragraphs = text.split("\n");
  let y = startY;

  for (const para of paragraphs) {
    if (!para.trim()) { y += lineHeight * 0.5; continue; }
    const lines = wrapText(ctx, para, maxWidth);
    for (const line of lines) {
      ctx.fillText(line, centerX, y);
      y += lineHeight;
    }
  }
  ctx.restore();
  return y;
}

// ─── قالب 1: كلاسيكي ذهبي ──────────────────────────────────────────────────
function drawClassicGold(ctx: CanvasRenderingContext2D, inv: GeneratedInvitation) {
  const cx = SIZE / 2;

  // الخلفية
  const bg = ctx.createRadialGradient(cx, SIZE * 0.3, 0, cx, cx, SIZE * 0.8);
  bg.addColorStop(0, "#2A1050");
  bg.addColorStop(0.5, "#1A0A2E");
  bg.addColorStop(1, "#0D0820");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // إطار خارجي
  const margin = 40;
  ctx.strokeStyle = "rgba(201,168,76,0.6)";
  ctx.lineWidth = 2;
  ctx.strokeRect(margin, margin, SIZE - margin * 2, SIZE - margin * 2);

  // إطار داخلي
  const m2 = 56;
  ctx.strokeStyle = "rgba(201,168,76,0.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(m2, m2, SIZE - m2 * 2, SIZE - m2 * 2);

  // زخارف الزوايا
  const corners = [[margin, margin], [SIZE - margin, margin], [margin, SIZE - margin], [SIZE - margin, SIZE - margin]] as const;
  for (const [x, y] of corners) {
    ctx.save();
    ctx.translate(x, y);
    const angle = (x > cx ? Math.PI : 0) + (y > cx ? Math.PI / 2 : 0);
    ctx.rotate(angle);
    ctx.strokeStyle = "#C9A84C";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 30); ctx.lineTo(0, 0); ctx.lineTo(30, 0);
    ctx.stroke();
    ctx.restore();
  }

  // خط ذهبي فاصل علوي
  const goldGrad = ctx.createLinearGradient(120, 0, SIZE - 120, 0);
  goldGrad.addColorStop(0, "transparent");
  goldGrad.addColorStop(0.3, "#C9A84C");
  goldGrad.addColorStop(0.7, "#C9A84C");
  goldGrad.addColorStop(1, "transparent");
  ctx.fillStyle = goldGrad;
  ctx.fillRect(120, 200, SIZE - 240, 1);

  // "✦ ── ✦ ── ✦"
  ctx.font = "bold 24px 'Cairo', sans-serif";
  ctx.fillStyle = "rgba(201,168,76,0.7)";
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillText("✦  ──  ✦  ──  ✦", cx, 180);

  // النص الرئيسي
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 34px 'Noto Naskh Arabic', 'Cairo', serif";
  let y = drawTextBlock(ctx, inv.mainText, cx, 240, SIZE - 200, 52);

  // خط فاصل
  ctx.fillStyle = goldGrad;
  ctx.fillRect(120, y + 20, SIZE - 240, 1);
  y += 40;

  // النص الفرعي
  if (inv.subText) {
    ctx.font = "400 26px 'Cairo', sans-serif";
    ctx.fillStyle = "rgba(201,168,76,0.9)";
    y = drawTextBlock(ctx, inv.subText, cx, y + 20, SIZE - 240, 44);
    y += 20;
  }

  // الخاتمة
  if (inv.footer) {
    ctx.font = "italic 22px 'Noto Naskh Arabic', serif";
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    drawTextBlock(ctx, inv.footer, cx, y + 20, SIZE - 240, 38);
  }

  // "✦ ── ✦ ── ✦" سفلي
  ctx.font = "bold 20px 'Cairo', sans-serif";
  ctx.fillStyle = "rgba(201,168,76,0.5)";
  ctx.textAlign = "center";
  ctx.fillText("✦  ──  ✦  ──  ✦", cx, SIZE - 110);
}

// ─── قالب 2: حديث أبيض ──────────────────────────────────────────────────────
function drawModernWhite(ctx: CanvasRenderingContext2D, inv: GeneratedInvitation) {
  const cx = SIZE / 2;

  // الخلفية
  ctx.fillStyle = "#FAFAFA";
  ctx.fillRect(0, 0, SIZE, SIZE);

  // خط ذهبي رفيع كإطار
  ctx.strokeStyle = "#C9A84C";
  ctx.lineWidth = 3;
  ctx.strokeRect(50, 50, SIZE - 100, SIZE - 100);
  ctx.strokeStyle = "rgba(201,168,76,0.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(62, 62, SIZE - 124, SIZE - 124);

  // نقاط الزوايا
  for (const [x, y] of [[50, 50], [SIZE - 50, 50], [50, SIZE - 50], [SIZE - 50, SIZE - 50]] as const) {
    ctx.fillStyle = "#C9A84C";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // شريط ذهبي علوي
  const goldLine = ctx.createLinearGradient(100, 0, SIZE - 100, 0);
  goldLine.addColorStop(0, "transparent");
  goldLine.addColorStop(0.2, "#C9A84C");
  goldLine.addColorStop(0.8, "#C9A84C");
  goldLine.addColorStop(1, "transparent");

  ctx.fillStyle = goldLine;
  ctx.fillRect(100, 160, SIZE - 200, 2);

  // زخرفة
  ctx.font = "24px 'Cairo', sans-serif";
  ctx.fillStyle = "#C9A84C";
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillText("· · · ◆ · · ·", cx, 148);

  // النص الرئيسي
  ctx.fillStyle = "#1A1A1A";
  ctx.font = "bold 32px 'Cairo', sans-serif";
  let y = drawTextBlock(ctx, inv.mainText, cx, 220, SIZE - 220, 50);

  ctx.fillStyle = goldLine;
  ctx.fillRect(100, y + 20, SIZE - 200, 1);
  y += 40;

  if (inv.subText) {
    ctx.font = "500 24px 'Cairo', sans-serif";
    ctx.fillStyle = "#555555";
    y = drawTextBlock(ctx, inv.subText, cx, y + 20, SIZE - 240, 42);
    y += 20;
  }

  if (inv.footer) {
    ctx.font = "italic 20px 'Noto Naskh Arabic', serif";
    ctx.fillStyle = "#888888";
    drawTextBlock(ctx, inv.footer, cx, y + 20, SIZE - 280, 36);
  }

  ctx.fillStyle = "#C9A84C";
  ctx.font = "20px 'Cairo', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("· · · ◆ · · ·", cx, SIZE - 100);
}

// ─── قالب 3: أندلسي زخرفي ───────────────────────────────────────────────────
function drawAndalusian(ctx: CanvasRenderingContext2D, inv: GeneratedInvitation) {
  const cx = SIZE / 2;

  // الخلفية
  ctx.fillStyle = "#0E2818";
  ctx.fillRect(0, 0, SIZE, SIZE);

  // نمط هندسي متكرر
  ctx.strokeStyle = "rgba(201,168,76,0.12)";
  ctx.lineWidth = 1;
  const step = 80;
  for (let x = 0; x < SIZE; x += step) {
    for (let y = 0; y < SIZE; y += step) {
      ctx.beginPath();
      ctx.moveTo(x + step / 2, y);
      ctx.lineTo(x + step, y + step / 2);
      ctx.lineTo(x + step / 2, y + step);
      ctx.lineTo(x, y + step / 2);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // طبقة شفافة مركزية
  const centerFade = ctx.createRadialGradient(cx, cx, 100, cx, cx, SIZE * 0.6);
  centerFade.addColorStop(0, "rgba(14,40,24,0.9)");
  centerFade.addColorStop(1, "transparent");
  ctx.fillStyle = centerFade;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // إطار ذهبي مزدوج
  ctx.strokeStyle = "#C9A84C";
  ctx.lineWidth = 3;
  ctx.strokeRect(45, 45, SIZE - 90, SIZE - 90);
  ctx.strokeStyle = "rgba(201,168,76,0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(60, 60, SIZE - 120, SIZE - 120);

  // تاج علوي
  const topGrad = ctx.createLinearGradient(cx - 200, 0, cx + 200, 0);
  topGrad.addColorStop(0, "transparent");
  topGrad.addColorStop(0.3, "#C9A84C");
  topGrad.addColorStop(0.7, "#C9A84C");
  topGrad.addColorStop(1, "transparent");
  ctx.fillStyle = topGrad;
  ctx.fillRect(cx - 200, 185, 400, 2);

  ctx.font = "bold 28px 'Cairo', sans-serif";
  ctx.fillStyle = "#C9A84C";
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillText("❧  ✦  ❧", cx, 172);

  // النص الرئيسي
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 34px 'Noto Naskh Arabic', serif";
  let y = drawTextBlock(ctx, inv.mainText, cx, 240, SIZE - 200, 54);

  ctx.fillStyle = topGrad;
  ctx.fillRect(cx - 180, y + 20, 360, 1);
  y += 40;

  if (inv.subText) {
    ctx.font = "400 26px 'Cairo', sans-serif";
    ctx.fillStyle = "rgba(201,168,76,0.95)";
    y = drawTextBlock(ctx, inv.subText, cx, y + 20, SIZE - 240, 44);
    y += 20;
  }

  if (inv.footer) {
    ctx.font = "italic 22px 'Noto Naskh Arabic', serif";
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    drawTextBlock(ctx, inv.footer, cx, y + 20, SIZE - 260, 38);
  }

  ctx.font = "bold 24px 'Cairo', sans-serif";
  ctx.fillStyle = "rgba(201,168,76,0.6)";
  ctx.textAlign = "center";
  ctx.fillText("❧  ✦  ❧", cx, SIZE - 105);
}

// ─── قالب 4: بسيط مينيمال ───────────────────────────────────────────────────
function drawMinimal(ctx: CanvasRenderingContext2D, inv: GeneratedInvitation) {
  const cx = SIZE / 2;

  // الخلفية بيضاء نقية
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, SIZE, SIZE);

  // حدود دقيقة جداً
  ctx.strokeStyle = "rgba(201,168,76,0.25)";
  ctx.lineWidth = 1;
  ctx.strokeRect(70, 70, SIZE - 140, SIZE - 140);

  // نجوم صغيرة بسيطة
  function drawStar(x: number, y: number, size: number) {
    ctx.fillStyle = "#C9A84C";
    ctx.font = `${size}px 'Cairo', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("✦", x, y);
  }

  drawStar(cx, 140, 28);

  // خط رفيع
  ctx.strokeStyle = "#C9A84C";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(cx - 120, 165);
  ctx.lineTo(cx + 120, 165);
  ctx.stroke();

  // النص الرئيسي
  ctx.fillStyle = "#111111";
  ctx.font = "bold 36px 'Cairo', sans-serif";
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  let y = drawTextBlock(ctx, inv.mainText, cx, 220, SIZE - 220, 56);

  ctx.strokeStyle = "rgba(201,168,76,0.4)";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(cx - 100, y + 20);
  ctx.lineTo(cx + 100, y + 20);
  ctx.stroke();
  y += 40;

  if (inv.subText) {
    ctx.font = "400 26px 'Cairo', sans-serif";
    ctx.fillStyle = "#444444";
    y = drawTextBlock(ctx, inv.subText, cx, y + 20, SIZE - 260, 44);
    y += 20;
  }

  if (inv.footer) {
    ctx.font = "300 22px 'Cairo', sans-serif";
    ctx.fillStyle = "#888888";
    drawTextBlock(ctx, inv.footer, cx, y + 20, SIZE - 300, 38);
  }

  drawStar(cx, SIZE - 110, 24);
}

// ─── الدالة الرئيسية ─────────────────────────────────────────────────────────
export async function drawInvitationTemplate(
  canvas: HTMLCanvasElement,
  template: TemplateType,
  invitation: GeneratedInvitation,
  targetSize = SIZE
) {
  await waitForFonts();

  canvas.width = targetSize;
  canvas.height = targetSize;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  const scale = targetSize / SIZE;
  if (scale !== 1) ctx.scale(scale, scale);

  switch (template) {
    case "classic-gold":   drawClassicGold(ctx, invitation);   break;
    case "modern-white":   drawModernWhite(ctx, invitation);   break;
    case "andalusian":     drawAndalusian(ctx, invitation);    break;
    case "minimal":        drawMinimal(ctx, invitation);       break;
  }
}

export async function exportCanvasAsImage(
  canvas: HTMLCanvasElement,
  filename = "دعوة.jpg",
  quality = 0.92
): Promise<void> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) { reject(new Error("Failed to export image")); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        resolve();
      },
      "image/jpeg",
      quality
    );
  });
}
