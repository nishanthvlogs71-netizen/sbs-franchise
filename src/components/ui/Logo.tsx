
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
};

export default function Logo({
  tone = "light",
  className,
}: LogoProps) {
  const isLight = tone === "light";

  const restOfName = siteConfig.name
    .replace(siteConfig.shortName, "")
    .trim();

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative grid size-11 place-items-center rounded-xl bg-linear-to-br from-royal-500 to-navy-700 shadow-lg ring-1 ring-white/25">
        <span className="font-display text-[0.95rem] font-extrabold text-white">
          SBS
        </span>

        <span
          className={cn(
            "absolute -right-1 -top-1 size-3 rounded-full bg-gold-400 ring-2",
            isLight ? "ring-navy-900" : "ring-white"
          )}
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-bold",
            isLight ? "text-white" : "text-navy-900"
          )}
        >
          {siteConfig.shortName}
        </span>

        <span
          className={cn(
            "mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em]",
            isLight ? "text-gold-400" : "text-gold-700"
          )}
        >
          {restOfName}
        </span>
      </span>
    </span>
  );
}
