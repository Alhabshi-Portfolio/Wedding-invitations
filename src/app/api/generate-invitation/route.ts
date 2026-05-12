import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { FullFormValues } from "@/lib/schemas";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function buildUserPrompt(data: FullFormValues): string {
  const eventLabels: Record<string, string> = {
    wedding: "زفاف",
    engagement: "خطوبة",
    newborn: "بشارة مولود",
    graduation: "تخرج",
  };

  const lines: string[] = [
    `نوع المناسبة: ${eventLabels[data.eventType] || data.eventType}`,
    `اللهجة المطلوبة: ${data.tone === "formal" ? "عربي فصيح رسمي وبلاغي" : "سعودي عامي دافئ وشعبي"}`,
  ];

  if (data.eventType === "wedding" || data.eventType === "engagement") {
    if (data.groomName)   lines.push(`اسم العريس/الخطيب: ${data.groomName}`);
    if (data.brideName)   lines.push(`اسم العروس/الخطيبة: ${data.brideName}`);
    if (data.parentName)  lines.push(`اسم ولي الأمر: ${data.parentName}`);
    if (data.eventDate) {
      const d = new Date(data.eventDate);
      lines.push(`تاريخ المناسبة: ${d.toLocaleDateString("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`);
    }
    if (data.eventTime) {
      const [h, m] = data.eventTime.split(":");
      const hour = parseInt(h);
      const period = hour >= 12 ? "مساءً" : "صباحاً";
      lines.push(`وقت المناسبة: ${hour % 12 || 12}:${m} ${period}`);
    }
    if (data.venue)  lines.push(`مكان الإقامة: ${data.venue}`);
    if (data.city)   lines.push(`المدينة: ${data.city}`);
  }

  if (data.eventType === "newborn") {
    if (data.fatherName)  lines.push(`اسم الأب: ${data.fatherName}`);
    if (data.babyName)    lines.push(`اسم المولود: ${data.babyName}`);
    if (data.babyGender)  lines.push(`جنس المولود: ${data.babyGender === "male" ? "ذكر" : "أنثى"}`);
  }

  if (data.eventType === "graduation") {
    if (data.graduateName)   lines.push(`اسم المتخرج: ${data.graduateName}`);
    if (data.specialization) lines.push(`التخصص والدرجة: ${data.specialization}`);
    if (data.university)     lines.push(`الجامعة: ${data.university}`);
    if (data.ceremonyDate) {
      const d = new Date(data.ceremonyDate);
      lines.push(`تاريخ الحفل: ${d.toLocaleDateString("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`);
    }
    if (data.ceremonyTime) {
      const [h, m] = data.ceremonyTime.split(":");
      const hour = parseInt(h);
      const period = hour >= 12 ? "مساءً" : "صباحاً";
      lines.push(`وقت الحفل: ${hour % 12 || 12}:${m} ${period}`);
    }
    if (data.ceremonyVenue) lines.push(`مكان الحفل: ${data.ceremonyVenue}`);
  }

  return lines.join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const data: FullFormValues = await req.json();

    if (!data.eventType) {
      return NextResponse.json({ error: "نوع المناسبة مطلوب" }, { status: 400 });
    }

    const systemPrompt = `أنت متخصص في كتابة دعوات الأفراح العربية الراقية.
مهمتك: توليد نص دعوة أنيق ومناسب بناءً على التفاصيل المقدمة.

قواعد توليد النص:
- إذا كانت اللهجة فصيحة: استخدم أسلوباً بلاغياً راقياً، وابدأ mainText بـ "بسم الله الرحمن الرحيم" إذا كانت مناسبة رسمية. اعتمد صياغة تقليدية أنيقة.
- إذا كانت اللهجة عامية سعودية: استخدم لهجة دافئة وشعبية، وأسلوباً قريباً وودوداً، ويمكنك استخدام تعابير سعودية مألوفة.
- mainText: النص الرئيسي للدعوة (4-6 أسطر بالعربي).
- subText: تفاصيل المكان والوقت والتاريخ إن وُجدت، وإلا فاتركه فارغاً.
- footer: جملة ختامية أو دعاء قصير (سطر أو سطران).

أخرج JSON فقط بهذا الشكل بالضبط، بدون أي نص خارجه:
{
  "mainText": "...",
  "subText": "...",
  "footer": "..."
}`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: buildUserPrompt(data) }],
    });

    const raw = message.content[0].type === "text" ? message.content[0].text : "";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("استجابة غير صالحة من الذكاء الاصطناعي");

    const result = JSON.parse(jsonMatch[0]);

    if (!result.mainText) throw new Error("النص المُوَلَّد غير مكتمل");

    return NextResponse.json(result);
  } catch (e) {
    console.error("[generate-invitation]", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "خطأ في الخادم" },
      { status: 500 }
    );
  }
}
