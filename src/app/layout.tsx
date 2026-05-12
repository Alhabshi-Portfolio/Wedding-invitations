import type { Metadata } from "next";
import { InvitationProvider } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  title: "مولِّد دعوات الأفراح",
  description: "أنشئ دعوات مناسباتك بأسلوب فاخر — زفاف، خطوبة، بشارة مولود، تخرُّج",
  keywords: ["دعوة", "زواج", "خطوبة", "عقيقة", "تخرج", "مولّد دعوات", "دعوة رقمية"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-dark antialiased">
        <InvitationProvider>
          {children}
        </InvitationProvider>
      </body>
    </html>
  );
}
