"use client";

import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { fullFormSchema, type FullFormValues } from "@/lib/schemas";
import { useInvitationStore } from "@/lib/store";
import StepIndicator from "./StepIndicator";
import Step1EventType from "./steps/Step1EventType";
import Step2Details from "./steps/Step2Details";
import Step3Style from "./steps/Step3Style";
import Step4Review from "./steps/Step4Review";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Sparkles, Loader2 } from "lucide-react";

interface MultiStepFormProps {
  initialType?: string;
}

export default function MultiStepForm({ initialType }: MultiStepFormProps) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setFormData, setGenerated } = useInvitationStore();

  const methods = useForm<FullFormValues>({
    resolver: zodResolver(fullFormSchema),
    defaultValues: {
      eventType: (initialType as FullFormValues["eventType"]) || undefined,
      tone: "formal",
      outputType: "image",
      template: "classic-gold",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (initialType) {
      setStep(2);
    }
  }, [initialType]);

  const goNext = () => setStep((s) => Math.min(s + 1, 4));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  async function onSubmit(values: FullFormValues) {
    setSubmitting(true);
    setError(null);

    try {
      setFormData(values);

      const res = await fetch("/api/generate-invitation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "حدث خطأ أثناء توليد الدعوة");
      }

      const data = await res.json();
      setGenerated(data);
      router.push("/result");
    } catch (e) {
      setError(e instanceof Error ? e.message : "حدث خطأ غير متوقع");
      setSubmitting(false);
    }
  }

  const eventType = methods.watch("eventType");

  return (
    <FormProvider {...methods}>
      <div className="w-full max-w-2xl mx-auto">
        <StepIndicator currentStep={step} />

        <div className="glass rounded-2xl p-6 md:p-8">
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            {step === 1 && <Step1EventType onNext={goNext} />}
            {step === 2 && <Step2Details />}
            {step === 3 && <Step3Style />}
            {step === 4 && <Step4Review />}

            {/* خطأ */}
            {error && (
              <div className="mt-4 rounded-xl bg-red-900/20 border border-red-500/30 p-4 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            {/* أزرار التنقل */}
            {step > 1 && (
              <div className="flex items-center gap-3 mt-8">
                <Button type="button" variant="secondary" onClick={goBack} className="flex-1">
                  <ArrowRight className="w-4 h-4" />
                  السابق
                </Button>

                {step < 4 ? (
                  <Button
                    type="button"
                    onClick={goNext}
                    disabled={step === 1 && !eventType}
                    className="flex-1"
                  >
                    التالي
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="flex-1"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        جارٍ التوليد...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        ولِّد الدعوة
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </FormProvider>
  );
}
