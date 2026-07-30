import Image from "next/image";
import logo from "@/public/logo.png";
import { site } from "@/lib/content";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {/* eager, damit die Marke im Header nicht nachträglich einblendet */}
      <Image
        src={logo}
        alt={`${site.name} Logo`}
        loading="eager"
        sizes="72px"
        className="h-11 w-auto"
      />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl font-extrabold tracking-tight text-cream">
            {site.name}
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-500/80">
            {site.slogan}
          </span>
        </span>
      )}
    </span>
  );
}
