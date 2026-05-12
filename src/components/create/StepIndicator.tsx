import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";

const STEPS = [
  { num: 1, label: "نوع المناسبة" },
  { num: 2, label: "التفاصيل" },
  { num: 3, label: "الأسلوب" },
  { num: 4, label: "المراجعة" },
];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const progress = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full mb-10">
      {/* شريط التقدم */}
      <Progress value={progress} className="mb-6" />

      {/* خطوات */}
      <div className="flex justify-between">
        {STEPS.map((step) => {
          const isDone = step.num < currentStep;
          const isActive = step.num === currentStep;

          return (
            <div key={step.num} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${isDone ? "bg-gold-gradient text-[#1A0A2E]" : ""}
                  ${isActive ? "bg-gold/20 border-2 border-gold text-gold animate-pulse-gold" : ""}
                  ${!isDone && !isActive ? "bg-white/5 border border-white/15 text-white/30" : ""}
                `}
              >
                {isDone ? <Check className="w-4 h-4" /> : step.num}
              </div>
              <span
                className={`text-xs transition-colors hidden sm:block
                  ${isActive ? "text-gold" : isDone ? "text-white/60" : "text-white/25"}
                `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
