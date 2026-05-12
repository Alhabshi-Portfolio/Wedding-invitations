import { Suspense } from "react";
import Header from "@/components/layout/Header";
import MultiStepFormWrapper from "./MultiStepFormWrapper";

export const metadata = {
  title: "إنشاء دعوة — مولِّد دعوات الأفراح",
};

export default function CreatePage() {
  return (
    <div className="min-h-screen bg-hero-radial">
      <Header />
      <main className="pt-28 pb-16 px-4">
        <Suspense fallback={null}>
          <MultiStepFormWrapper />
        </Suspense>
      </main>
    </div>
  );
}
