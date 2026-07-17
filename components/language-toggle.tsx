"use client";

import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function LanguageToggle({ locale }: { locale: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (target: string) => {
    if (target === locale) return;
    const rest = pathname.replace(/^\/(fr|en)/, "");
    router.push(`/${target}${rest || ""}`);
  };

  return (
    <div className="flex items-center font-mono text-[11px] tracking-[0.2em]">
      {(["fr", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1.5 text-creme/30">/</span>}
          <button
            onClick={() => switchTo(l)}
            aria-current={locale === l ? "true" : undefined}
            className={cn(
              "uppercase transition-colors",
              locale === l ? "text-or" : "text-creme/50 hover:text-creme"
            )}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
