"use client";

import { useSearchParams } from "next/navigation";
import MultiStepForm from "@/components/create/MultiStepForm";

export default function MultiStepFormWrapper() {
  const params = useSearchParams();
  const type = params.get("type") || undefined;

  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
          إنشاء دعوتك
        </h1>
        <p className="text-white/40">أجب على الأسئلة التالية وسيتولى الذكاء الاصطناعي الباقي</p>
      </div>
      <MultiStepForm initialType={type} />
    </div>
  );
}
