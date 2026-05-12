"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-3 rounded-2xl glass border border-white/8 px-5 py-3 flex items-center justify-between">
          {/* الشعار */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold-sm group-hover:shadow-gold-glow transition-shadow">
              <span className="text-base">💌</span>
            </div>
            <span className="font-display font-bold text-gold text-base hidden sm:block">
              مولِّد الدعوات
            </span>
          </Link>

          {/* التنقل */}
          <nav className="flex items-center gap-1">
            <Link href="/">
              <Button
                variant="ghost"
                size="sm"
                className={pathname === "/" ? "text-gold bg-gold/10" : ""}
              >
                الرئيسية
              </Button>
            </Link>
            <Link href="/create">
              <Button
                variant={pathname.startsWith("/create") ? "outline" : "ghost"}
                size="sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                إنشاء دعوة
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
