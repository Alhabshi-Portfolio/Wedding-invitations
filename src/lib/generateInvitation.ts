export type EventType = "wedding" | "engagement" | "aqeeqa" | "graduation";
export type ToneType = "formal" | "dialect";

export interface InvitationInput {
  eventType: EventType;
  name: string;
  date: string;
  venue: string;
  tone: ToneType;
}

const ornament = "✦ ── ❧ ── ✦";
const basmala = "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ";

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

const templates: Record<EventType, Record<ToneType, (input: InvitationInput) => string>> = {
  wedding: {
    formal: ({ name, date, venue }) => `${basmala}

${ornament}

يُسعد عائلة ${name}
أن تتشرَّف بدعوتكم الكريمة
لحضور حفل زفاف نجلها / ابنتها

✦ ${name} ✦

وذلك في يوم ${formatDate(date)}

في قاعة ${venue}

نسألُ اللهَ العظيم أن يجمعنا على الخير
ويُتمَّ الفرحة بحضوركم

${ornament}`,

    dialect: ({ name, date, venue }) => `${ornament}

الحمدلله على كل نعمة 🤍

يسعد عائلة ${name}
إنهم يدعونكم لحفل زواج

✦ ${name} ✦

يوم ${formatDate(date)}

في ${venue}

ما تكتمل الفرحة إلا بوجودكم
نورونا 🌹

${ornament}`,
  },

  engagement: {
    formal: ({ name, date, venue }) => `${basmala}

${ornament}

تشرُف عائلة ${name}
بدعوتكم الكريمة لحضور حفل خطوبة

✦ ${name} ✦

وذلك في يوم ${formatDate(date)}

بقاعة ${venue}

يسعدنا مشاركتكم هذه المناسبة السعيدة
ويُكمل الفرحةَ حضورُكم الكريم

${ornament}`,

    dialect: ({ name, date, venue }) => `${ornament}

بكل فرح وسرور 💍

يدعوكم ${name}
لحضور حفل خطوبته

يوم ${formatDate(date)}

في ${venue}

فرحتنا ما تكتمل إلا بيكم 🤍

${ornament}`,
  },

  aqeeqa: {
    formal: ({ name, date, venue }) => `${basmala}

${ornament}

الحمدُ للهِ على نعمة المولود

يُسرُّ ${name}
بدعوتكم الكريمة لحضور حفل عقيقة مولوده

وذلك في يوم ${formatDate(date)}

في ${venue}

نسألُ اللهَ أن يبارك في المولود
ويجعله قرَّة عين لوالديه

${ornament}`,

    dialect: ({ name, date, venue }) => `${ornament}

الحمدلله على النعمة 🍼

يدعوكم ${name}
لحضور عقيقة مولوده

يوم ${formatDate(date)}

في ${venue}

الله يبارك في المولود
ويسعدنا تشريفكم 🌙

${ornament}`,
  },

  graduation: {
    formal: ({ name, date, venue }) => `${basmala}

${ornament}

بقلبٍ مفعمٍ بالفرح والامتنان

تتشرَّف عائلة ${name}
بدعوتكم الكريمة لحضور حفل تخرُّج

✦ ${name} ✦

وذلك في يوم ${formatDate(date)}

بقاعة ${venue}

نسألُ اللهَ أن يُوفِّقه في مسيرته العلمية والمهنية
ويُكمل بهجة هذا اليوم حضورُكم الكريم

${ornament}`,

    dialect: ({ name, date, venue }) => `${ornament}

الله يبارك 🎓

بقلب فرحان يدعوكم
${name}

لحضور حفل تخرجه

يوم ${formatDate(date)}

في ${venue}

حضوركم يكمل فرحتنا
نورونا 🌟

${ornament}`,
  },
};

export function generateInvitation(input: InvitationInput): string {
  return templates[input.eventType][input.tone](input);
}
