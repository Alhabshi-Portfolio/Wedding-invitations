"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type InvitationInput, type EventType, type ToneType } from "@/lib/generateInvitation";
import { Sparkles } from "lucide-react";

const eventTypes: { value: EventType; label: string; icon: string }[] = [
  { value: "wedding", label: "زواج", icon: "💍" },
  { value: "engagement", label: "خطوبة", icon: "💒" },
  { value: "aqeeqa", label: "عقيقة", icon: "🍼" },
  { value: "graduation", label: "تخرُّج", icon: "🎓" },
];

const tones: { value: ToneType; label: string; desc: string }[] = [
  { value: "formal", label: "عربي فصيح", desc: "أسلوب رسمي راقٍ" },
  { value: "dialect", label: "عامي سعودي", desc: "دافئ وقريب" },
];

interface InvitationFormProps {
  onGenerate: (input: InvitationInput) => void;
  isLoading: boolean;
}

export default function InvitationForm({ onGenerate, isLoading }: InvitationFormProps) {
  const [eventType, setEventType] = useState<EventType | "">("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [tone, setTone] = useState<ToneType | "">("");

  const isValid = eventType && name.trim() && date && venue.trim() && tone;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onGenerate({
      eventType: eventType as EventType,
      name: name.trim(),
      date,
      venue: venue.trim(),
      tone: tone as ToneType,
    });
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-right">تفاصيل المناسبة</CardTitle>
        <CardDescription className="text-right">
          أدخل بيانات مناسبتك لتوليد الدعوة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5" dir="rtl">

          {/* نوع المناسبة */}
          <div className="space-y-2">
            <Label>نوع المناسبة</Label>
            <div className="grid grid-cols-2 gap-2">
              {eventTypes.map((et) => (
                <button
                  key={et.value}
                  type="button"
                  onClick={() => setEventType(et.value)}
                  className={`flex items-center gap-2 rounded-lg border p-3 text-sm transition-all cursor-pointer
                    ${eventType === et.value
                      ? "border-gold-500 bg-gold-600/20 text-gold-300"
                      : "border-stone-600 bg-stone-800/40 text-stone-300 hover:border-stone-500 hover:bg-stone-700/40"
                    }`}
                >
                  <span className="text-lg">{et.icon}</span>
                  <span className="font-medium">{et.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* الاسم */}
          <div className="space-y-2">
            <Label htmlFor="name">اسم صاحب المناسبة</Label>
            <Input
              id="name"
              placeholder="مثال: أحمد بن عبدالله آل سعيد"
              value={name}
              onChange={(e) => setName(e.target.value)}
              dir="rtl"
            />
          </div>

          {/* التاريخ */}
          <div className="space-y-2">
            <Label htmlFor="date">تاريخ المناسبة</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-left"
              dir="ltr"
            />
          </div>

          {/* المكان */}
          <div className="space-y-2">
            <Label htmlFor="venue">مكان الإقامة</Label>
            <Input
              id="venue"
              placeholder="مثال: قاعة الأندلس، الرياض"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              dir="rtl"
            />
          </div>

          {/* لهجة الدعوة */}
          <div className="space-y-2">
            <Label>أسلوب الدعوة</Label>
            <div className="grid grid-cols-2 gap-2">
              {tones.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTone(t.value)}
                  className={`flex flex-col items-start rounded-lg border p-3 text-sm transition-all cursor-pointer
                    ${tone === t.value
                      ? "border-gold-500 bg-gold-600/20 text-gold-300"
                      : "border-stone-600 bg-stone-800/40 text-stone-300 hover:border-stone-500 hover:bg-stone-700/40"
                    }`}
                >
                  <span className="font-semibold">{t.label}</span>
                  <span className={`text-xs mt-0.5 ${tone === t.value ? "text-gold-400/70" : "text-stone-500"}`}>
                    {t.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* زر التوليد */}
          <Button
            type="submit"
            size="lg"
            disabled={!isValid || isLoading}
            className="w-full mt-2 text-base font-bold"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin inline-block w-4 h-4 border-2 border-stone-900/40 border-t-stone-900 rounded-full" />
                جارٍ التوليد...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                ولِّد الدعوة
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
